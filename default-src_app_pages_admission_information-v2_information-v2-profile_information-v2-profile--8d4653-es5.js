(function () {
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

  (self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["default-src_app_pages_admission_information-v2_information-v2-profile_information-v2-profile--8d4653"], {
    /***/
    13227:
    /*!****************************************************************************************************************************************************************************************************!*\
      !*** ./src/app/pages/admission/information-v2/information-v2-profile/information-v2-profile-achievement/information-v2-profile-achievement-edit/information-profile-achievement-edit.component.ts ***!
      \****************************************************************************************************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "InformationV2ProfileAchievementEditComponent": function InformationV2ProfileAchievementEditComponent() {
          return (
            /* binding */
            _InformationV2ProfileAchievementEditComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../../../@core/data/code */
      93605);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/common */
      16274);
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

      function InformationV2ProfileAchievementEditComponent_nb_alert_0_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](0, "nb-alert", 22);
        }

        if (rf & 2) {
          var ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("textContent", ctx_r0.error);
        }
      }

      function InformationV2ProfileAchievementEditComponent_tr_44_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "tr", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "td", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](3, 1, "No Data"));
        }
      }

      function InformationV2ProfileAchievementEditComponent_tr_45_span_6_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](2, 1, "Achievement Type is Required"), " ");
        }
      }

      function InformationV2ProfileAchievementEditComponent_tr_45_span_10_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](2, 1, "Achievement Name is Required"), " ");
        }
      }

      function InformationV2ProfileAchievementEditComponent_tr_45_Template(rf, ctx) {
        if (rf & 1) {
          var _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "tr", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "td", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "td", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](4, "ng-select", 28);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](5, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](6, InformationV2ProfileAchievementEditComponent_tr_45_span_6_Template, 3, 3, "span", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "td", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](8, "input", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](10, InformationV2ProfileAchievementEditComponent_tr_45_span_10_Template, 3, 3, "span", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](11, "td", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](12, "ng-select", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](13, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](14, "td", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](15, "ng-select", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](16, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](17, "td", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](18, "input", 33);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](19, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](20, "td", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](21, "button", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function InformationV2ProfileAchievementEditComponent_tr_45_Template_button_click_21_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r10);

            var i_r6 = restoredCtx.index;

            var ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();

            return ctx_r9.onRemoveAchievementAt(i_r6);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](22, "nb-icon", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var i_r6 = ctx.index;

          var ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("formGroupName", i_r6);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](i_r6 + 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](5, 15, "Select Achievement Type"));

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("items", ctx_r2.achievementTypes)("clearable", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r2.onGetAchievement().at(i_r6).get("achievement_category").touched && (ctx_r2.onGetAchievement().at(i_r6).get("achievement_category").errors == null ? null : ctx_r2.onGetAchievement().at(i_r6).get("achievement_category").errors["required"]));

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](9, 17, "Input Achievement Name"));

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r2.onGetAchievement().at(i_r6).get("achievement_name").touched && (ctx_r2.onGetAchievement().at(i_r6).get("achievement_name").errors == null ? null : ctx_r2.onGetAchievement().at(i_r6).get("achievement_name").errors["required"]));

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](13, 19, "Select Level"));

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("items", ctx_r2.achievementLevels)("clearable", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](16, 21, "Select Year"));

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("items", ctx_r2.years)("clearable", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](19, 23, "Input Promoter"));
        }
      }

      function InformationV2ProfileAchievementEditComponent_tr_82_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "tr", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "td", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](3, 1, "No Data"));
        }
      }

      function InformationV2ProfileAchievementEditComponent_tr_83_span_6_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](2, 1, "Scholarship Type is Required"), " ");
        }
      }

      function InformationV2ProfileAchievementEditComponent_tr_83_Template(rf, ctx) {
        if (rf & 1) {
          var _r15 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "tr", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "td", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "td", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](4, "ng-select", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](5, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](6, InformationV2ProfileAchievementEditComponent_tr_83_span_6_Template, 3, 3, "span", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "td", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](8, "textarea", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](10, "td", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](11, "ng-select", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](12, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](13, "td", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](14, "ng-select", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](15, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](16, "td", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](17, "button", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function InformationV2ProfileAchievementEditComponent_tr_83_Template_button_click_17_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r15);

            var i_r12 = restoredCtx.index;

            var ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();

            return ctx_r14.onRemoveScholarshipAt(i_r12);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](18, "nb-icon", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var i_r12 = ctx.index;

          var ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("formGroupName", i_r12);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](i_r12 + 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](5, 13, "Select Scholarship Type"));

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("items", ctx_r4.scholarshipTypes)("clearable", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r4.onGetScholarship().at(i_r12).get("scholarship_type").touched && (ctx_r4.onGetScholarship().at(i_r12).get("scholarship_type").errors == null ? null : ctx_r4.onGetScholarship().at(i_r12).get("scholarship_type").errors["required"]));

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](9, 15, "Input Scholarship Description"));

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](12, 17, "Pick Start Year"));

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("items", ctx_r4.years)("clearable", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](15, 19, "Pick End Year"));

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("items", ctx_r4.years)("clearable", true);
        }
      }

      var _c0 = function _c0(a0, a1, a7, a8) {
        return {
          title: a0,
          text: a1,
          showCloseButton: true,
          showCancelButton: true,
          icon: "warning",
          confirmButtonColor: "#3085d6",
          cancelButtonColor: "#cc8800",
          confirmButtonText: a7,
          cancelButtonText: a8,
          reverseButtons: true
        };
      };

      var _InformationV2ProfileAchievementEditComponent = /*#__PURE__*/function () {
        function _InformationV2ProfileAchievementEditComponent(router, route, admissionService, toastr, ref) {
          _classCallCheck(this, _InformationV2ProfileAchievementEditComponent);

          this.router = router;
          this.route = route;
          this.admissionService = admissionService;
          this.toastr = toastr;
          this.ref = ref;
          this.loading = {
            profile: false,
            save: false
          };
          this.subscription = {
            profile: null,
            save: null
          };
          this.achievementTypes = ['Sains', 'Art', 'Sport', 'Other'];
          this.achievementLevels = ['School', 'Urban Village', 'Districts', 'Province', 'National', 'International'];
          this.years = [];
          this.scholarshipTypes = ['Student Achievement', 'Poor Students', 'Education', 'Superior'];
          this.data = {
            achievements: [],
            scholarships: [],
            removed_achievements: [],
            removed_scholarships: []
          };
          this.error = null;
          this.candidate_id = null;
        }

        return _createClass(_InformationV2ProfileAchievementEditComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            var currentYear = new Date().getFullYear();

            for (var i = currentYear; i >= currentYear - 19; i--) {
              this.years.push(i);
            }

            this.getParams();
            this.initForm();
          }
        }, {
          key: "getParams",
          value: function getParams() {
            var _this = this;

            this.route.params.subscribe(function (params) {
              var candidateId = +params.candidate_id;
              candidateId ? _this.getCandidateDetailById(candidateId) : _this.getCandidateDetailByUuid();
            });
          }
        }, {
          key: "getCandidateDetailById",
          value: function getCandidateDetailById(candidateId) {
            var _this2 = this;

            if (this.subscription.profile) {
              this.subscription.profile.unsubscribe();
            }

            this.loading.profile = true;
            this.subscription.profile = this.admissionService.candidateDetail(candidateId).subscribe(function (res) {
              if (res.status) {
                _this2.candidate_id = res.data.candidate.candidate_id;
                _this2.data.achievements = res.data.achievements;
                _this2.data.scholarships = res.data.scholarships;

                _this2.patchValue();
              } else {
                _this2.error = res.message;

                _this2.toastr.danger(_this2.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this2.loading.profile = false;

              _this2.ref.detectChanges();
            }, function (err) {
              _this2.error = _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error;

              _this2.toastr.danger(_this2.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this2.loading.profile = false;

              _this2.ref.detectChanges();
            });
          }
        }, {
          key: "getCandidateDetailByUuid",
          value: function getCandidateDetailByUuid() {
            var _this3 = this;

            if (this.subscription.profile) {
              this.subscription.profile.unsubscribe();
            }

            this.loading.profile = true;
            this.subscription.profile = this.admissionService.candidateMe().subscribe(function (res) {
              if (res.status) {
                _this3.candidate_id = res.data.candidate.candidate_id;
                _this3.data.achievements = res.data.achievements;
                _this3.data.scholarships = res.data.scholarships;

                _this3.patchValue();
              } else {
                _this3.error = res.message;

                _this3.toastr.danger(_this3.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this3.loading.profile = false;

              _this3.ref.detectChanges();
            }, function (err) {
              _this3.error = _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error;

              _this3.toastr.danger(_this3.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this3.loading.profile = false;

              _this3.ref.detectChanges();
            });
          }
        }, {
          key: "initForm",
          value: function initForm() {
            this.form = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroup({
              achievement: new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroup({
                achievements: new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormArray([])
              }),
              scholarship: new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroup({
                scholarships: new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormArray([])
              })
            });
          }
        }, {
          key: "patchValue",
          value: function patchValue() {
            var _this4 = this;

            if (this.data.achievements !== null || this.data.achievements.length === 0) {
              this.data.achievements.forEach(function (achievement) {
                _this4.onPushAchievement(achievement);
              });
            }

            if (this.data.scholarships !== null || this.data.scholarships.length === 0) {
              this.data.scholarships.forEach(function (scholarship) {
                _this4.onPushScholarship(scholarship);
              });
            }
          }
        }, {
          key: "onGetAchievement",
          value: function onGetAchievement() {
            return this.form.get('achievement').get('achievements');
          }
        }, {
          key: "onPushAchievement",
          value: function onPushAchievement() {
            var achievement = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            this.onGetAchievement().push(this.onNewAchievement(achievement));
          }
        }, {
          key: "onPopAchievement",
          value: function onPopAchievement() {
            if (this.onGetAchievement().length > 0) {
              this.data.removed_achievements.push(this.onGetAchievement().at(this.onGetAchievement().length - 1).value);
              this.onGetAchievement().removeAt(this.onGetAchievement().length - 1);
            }
          }
        }, {
          key: "onRemoveAchievementAt",
          value: function onRemoveAchievementAt(index) {
            this.data.removed_achievements.push(this.onGetAchievement().at(index).value);
            this.onGetAchievement().removeAt(index);
          }
        }, {
          key: "onGetScholarship",
          value: function onGetScholarship() {
            return this.form.get('scholarship').get('scholarships');
          }
        }, {
          key: "onPushScholarship",
          value: function onPushScholarship() {
            var scholarship = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            this.onGetScholarship().push(this.onNewScholarship(scholarship));
          }
        }, {
          key: "onPopScholarship",
          value: function onPopScholarship() {
            if (this.onGetScholarship().length > 0) {
              this.data.removed_scholarships.push(this.onGetScholarship().at(this.onGetScholarship().length - 1).value);
              this.onGetScholarship().removeAt(this.onGetScholarship().length - 1);
            }
          }
        }, {
          key: "onRemoveScholarshipAt",
          value: function onRemoveScholarshipAt(index) {
            this.data.removed_scholarships.push(this.onGetScholarship().at(index).value);
            this.onGetScholarship().removeAt(index);
          }
        }, {
          key: "onNewAchievement",
          value: function onNewAchievement() {
            var achievement = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            return new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroup({
              candidate_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControl(this.candidate_id),
              achievement_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControl(achievement ? achievement.achievement_id : null),
              achievement_category: new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControl(achievement ? achievement.achievement_category : null, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required),
              achievement_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControl(achievement ? achievement.achievement_name : null, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required),
              achievement_level: new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControl(achievement ? achievement.achievement_level : null),
              achievement_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControl(achievement ? achievement.achievement_year : null),
              promoter_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControl(achievement ? achievement.promoter_name : null)
            });
          }
        }, {
          key: "onNewScholarship",
          value: function onNewScholarship() {
            var scholarship = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            return new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroup({
              candidate_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControl(this.candidate_id),
              scholarship_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControl(scholarship ? scholarship.scholarship_id : null),
              scholarship_type: new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControl(scholarship ? scholarship.scholarship_type : null, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required),
              description: new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControl(scholarship ? scholarship.description : null),
              scholarship_year_start: new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControl(scholarship ? scholarship.scholarship_year_start : null),
              scholarship_year_end: new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControl(scholarship ? scholarship.scholarship_year_end : null)
            });
          }
        }, {
          key: "onCancel",
          value: function onCancel() {
            this.router.navigate(['../../profile'], {
              relativeTo: this.route
            });
          }
        }, {
          key: "onSubmit",
          value: function onSubmit() {
            var _this5 = this;

            if (this.subscription.save) {
              this.subscription.save.unsubscribe();
            }

            this.loading.save = true;
            this.subscription.save = this.admissionService.candidateAchievementUpdate(this.candidate_id, {
              achievements: this.form.value.achievement.achievements,
              scholarships: this.form.value.scholarship.scholarships,
              removed_achievements: this.data.removed_achievements.filter(function (i) {
                return i.achievement_id !== null;
              }).map(function (i) {
                return +i.achievement_id;
              }),
              removed_scholarships: this.data.removed_scholarships.filter(function (i) {
                return i.scholarship_id !== null;
              }).map(function (i) {
                return +i.scholarship_id;
              })
            }).subscribe(function (res) {
              if (res.status) {
                _this5.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.data_updated, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);

                _this5.onCancel();
              } else {
                _this5.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this5.loading.save = false;

              _this5.ref.detectChanges();
            }, function (err) {
              _this5.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this5.loading.save = false;

              _this5.ref.detectChanges();
            });
          }
        }]);
      }();

      _InformationV2ProfileAchievementEditComponent.ɵfac = function InformationV2ProfileAchievementEditComponent_Factory(t) {
        return new (t || _InformationV2ProfileAchievementEditComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_4__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_4__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_1__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_2__.ChangeDetectorRef));
      };

      _InformationV2ProfileAchievementEditComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
        type: _InformationV2ProfileAchievementEditComponent,
        selectors: [["skr-information-profile-achievement-edit"]],
        decls: 100,
        vars: 89,
        consts: [["status", "danger", 3, "textContent", 4, "ngIf"], [3, "nbSpinner"], [3, "formGroup"], ["formGroupName", "achievement"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-3"], [1, "text-uppercase"], [1, "font-italic", "d-block"], ["nbButton", "", "size", "small", "status", "success", "type", "button", 3, "click"], ["icon", "plus-outline"], [1, "table-responsive"], ["formArrayName", "achievements", 1, "table", "table-sm", "table-bordered"], [1, "text-center", "thead-dark", "text-nowrap"], [2, "width", "40px"], [1, "text-danger"], [2, "width", "60px"], ["class", "text-center", 4, "ngIf"], [3, "formGroupName", 4, "ngFor", "ngForOf"], ["formGroupName", "scholarship"], ["formArrayName", "scholarships", 1, "table", "table-sm", "table-bordered"], [1, "d-flex", "justify-content-end"], ["nbButton", "", "status", "warning", "type", "button", 1, "mr-3", 3, "disabled", "swal", "confirm"], ["nbButton", "", "status", "success", 3, "disabled", "nbSpinner", "swal", "confirm"], ["status", "danger", 3, "textContent"], [1, "text-center"], ["colspan", "7"], [3, "formGroupName"], [1, "align-middle", "text-center"], [1, "align-middle"], ["formControlName", "achievement_category", 3, "items", "placeholder", "clearable"], ["class", "form-text text-danger text-xs", 4, "ngIf"], ["formControlName", "achievement_name", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formControlName", "achievement_level", 3, "items", "placeholder", "clearable"], ["formControlName", "achievement_year", 3, "items", "placeholder", "clearable"], ["formControlName", "promoter_name", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["nbButton", "", "size", "tiny", "status", "danger", "type", "button", 3, "click"], ["icon", "trash-2-outline"], [1, "form-text", "text-danger", "text-xs"], ["colspan", "6"], ["formControlName", "scholarship_type", 3, "items", "placeholder", "clearable"], ["formControlName", "description", "fullWidth", "", "nbInput", "", "rows", "2", "type", "text", 3, "placeholder"], ["formControlName", "scholarship_year_start", 3, "items", "placeholder", "clearable"], ["formControlName", "scholarship_year_end", 3, "items", "placeholder", "clearable"]],
        template: function InformationV2ProfileAchievementEditComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](0, InformationV2ProfileAchievementEditComponent_nb_alert_0_Template, 1, 1, "nb-alert", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "nb-card", 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "nb-card-body");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "div", 2);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "div", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "div", 4);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "div", 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "strong");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](8);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](9, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](10, "span", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](11);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](12, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](13, "button", 7);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function InformationV2ProfileAchievementEditComponent_Template_button_click_13_listener() {
              return ctx.onPushAchievement();
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](14, "nb-icon", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](15, "div", 9);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](16, "table", 10);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](17, "thead", 11);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](18, "tr");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](19, "th", 12);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](20, "No");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](21, "th");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](22);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](23, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](24, "span", 13);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](25, "*");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](26, "th");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](27);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](28, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](29, "span", 13);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](30, "*");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](31, "th");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](32);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](33, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](34, "th");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](35);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](36, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](37, "th");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](38);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](39, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](40, "th", 14);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](41);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](42, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](43, "tbody");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](44, InformationV2ProfileAchievementEditComponent_tr_44_Template, 4, 3, "tr", 15);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](45, InformationV2ProfileAchievementEditComponent_tr_45_Template, 23, 25, "tr", 16);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](46, "hr");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](47, "div", 17);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](48, "div", 4);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](49, "div", 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](50, "strong");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](51);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](52, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](53, "span", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](54);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](55, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](56, "button", 7);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function InformationV2ProfileAchievementEditComponent_Template_button_click_56_listener() {
              return ctx.onPushScholarship();
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](57, "nb-icon", 8);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](58, "div", 9);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](59, "table", 18);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](60, "thead", 11);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](61, "tr");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](62, "th", 12);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](63, "No");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](64, "th");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](65);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](66, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](67, "span", 13);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](68, "*");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](69, "th");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](70);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](71, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](72, "th");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](73);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](74, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](75, "th");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](76);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](77, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](78, "th", 14);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](79);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](80, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](81, "tbody");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](82, InformationV2ProfileAchievementEditComponent_tr_82_Template, 4, 3, "tr", 15);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](83, InformationV2ProfileAchievementEditComponent_tr_83_Template, 19, 21, "tr", 16);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](84, "hr");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](85, "div", 19);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](86, "button", 20);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("confirm", function InformationV2ProfileAchievementEditComponent_Template_button_confirm_86_listener() {
              return ctx.onCancel();
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](87, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](88, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](89, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](90, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](91);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](92, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](93, "button", 21);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("confirm", function InformationV2ProfileAchievementEditComponent_Template_button_confirm_93_listener() {
              return ctx.onSubmit();
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](94, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](95, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](96, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](97, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](98);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](99, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.error);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("nbSpinner", ctx.loading.profile);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("formGroup", ctx.form);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](9, 29, "Student Achievement Information"));

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](12, 31, "Informasi Prestasi Siswa"));

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](11);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](23, 33, "Achievement Type"), " ");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](28, 35, "Achievement Name"), " ");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](33, 37, "Level"));

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](36, 39, "Year"));

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](39, 41, "Promoter"));

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](42, 43, "Action"));

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.onGetAchievement().length === 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx.onGetAchievement().controls);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](6);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](52, 45, "Student Scholarship Information"));

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](55, 47, "Informasi Beasiswa Siswa"));

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](11);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](66, 49, "Scholarship Type"), " ");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](71, 51, "Description"));

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](74, 53, "Year Start"));

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](77, 55, "Year End"));

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](80, 57, "Action"));

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.onGetScholarship().length === 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx.onGetScholarship().controls);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("disabled", ctx.loading.save)("swal", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpureFunction4"](79, _c0, _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](87, 59, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](88, 61, "other.menu_admission.batch.add.your_change_will_not_be_saved"), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](89, 63, "other.menu_admission.batch.add.yes"), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](90, 65, "main.cancel")));

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](92, 67, "main.cancel"), " ");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("disabled", ctx.form.invalid || ctx.loading.save)("nbSpinner", ctx.loading.save)("swal", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpureFunction4"](84, _c0, _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](94, 69, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](95, 71, "other.menu_admission.batch.edit.submit_update_profile_confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](96, 73, "OK"), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](97, 75, "main.cancel")));

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](99, 77, "main.save"), " ");
          }
        },
        directives: [_angular_common__WEBPACK_IMPORTED_MODULE_6__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbSpinnerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroupName, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbIconComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormArrayName, _angular_common__WEBPACK_IMPORTED_MODULE_6__.NgForOf, _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_7__.SwalDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbAlertComponent, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_8__.NgSelectComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControlName, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.DefaultValueAccessor, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbInputDirective],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_9__.TranslatePipe],
        styles: [".ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    45952:
    /*!*************************************************************************************************************************************************************************************!*\
      !*** ./src/app/pages/admission/information-v2/information-v2-profile/information-v2-profile-parent/information-v2-profile-parent-edit/information-profile-parent-edit.component.ts ***!
      \*************************************************************************************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "InformationV2ProfileParentEditComponent": function InformationV2ProfileParentEditComponent() {
          return (
            /* binding */
            _InformationV2ProfileParentEditComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../../../@core/data/code */
      93605);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../../../../@theme/components/status-loading/status-loading.component */
      43107);
      /* harmony import */


      var _theme_components_select_options_religion_religion_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../../../../@theme/components/select-options/religion/religion.component */
      51329);
      /* harmony import */


      var _theme_components_select_options_nationality_nationality_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../../../../@theme/components/select-options/nationality/nationality.component */
      63951);
      /* harmony import */


      var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! @ng-select/ng-select */
      21499);
      /* harmony import */


      var _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
      /*! @sweetalert2/ngx-sweetalert2 */
      38402);
      /* harmony import */


      var _theme_components_select_options_select_province_select_province_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../../../../@theme/components/select-options/select-province/select-province.component */
      68545);
      /* harmony import */


      var _theme_components_select_options_select_regency_select_regency_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../../../../@theme/components/select-options/select-regency/select-regency.component */
      27415);
      /* harmony import */


      var _theme_components_select_options_select_subdistrict_select_subdistrict_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../../../../../../@theme/components/select-options/select-subdistrict/select-subdistrict.component */
      88005);
      /* harmony import */


      var _theme_components_select_options_select_village_select_village_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! ../../../../../../@theme/components/select-options/select-village/select-village.component */
      26489);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);

      function InformationV2ProfileParentEditComponent_nb_alert_0_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](0, "nb-alert", 2);
        }

        if (rf & 2) {
          var ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("textContent", ctx_r0.error);
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "nb-card");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "nb-card-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](2, "skr-status-loading", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("show", ctx_r1.loading.profile);
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_29_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.email_required"), " ");
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_29_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_29_span_1_Template, 3, 3, "span", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r3.parentForm.get("father").get("email").errors["required"]);
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_30_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.invalid_email_format"), " ");
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_30_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_30_span_1_Template, 3, 3, "span", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r4.parentForm.get("father").get("email").errors["email"]);
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_43_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.father_name_required"), " ");
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_43_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_43_span_1_Template, 3, 3, "span", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r5.parentForm.get("father").get("parent_name").errors["required"]);
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_52_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.religion_required"), " ");
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_52_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_52_span_1_Template, 3, 3, "span", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r6.parentForm.get("father").get("religion_id").errors["required"]);
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_61_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.nationality_required"), " ");
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_61_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_61_span_1_Template, 3, 3, "span", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r7.parentForm.get("father").get("nationality_id").errors["required"]);
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_71_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.place_of_birth_required"), " ");
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_71_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_71_span_1_Template, 3, 3, "span", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r8.parentForm.get("father").get("place_of_birth").errors["required"]);
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_83_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.date_of_birth_required"), " ");
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_83_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_83_span_1_Template, 3, 3, "span", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r10.parentForm.get("father").get("date_of_birth").errors["required"]);
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_183_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.full_address_required"), " ");
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_183_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_183_span_1_Template, 3, 3, "span", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r13.parentForm.get("father").get("address").errors["required"]);
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_202_Template(rf, ctx) {
        if (rf & 1) {
          var _r51 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](2, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4, " Province ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](6, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](7, " Provinsi ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](8, "skr-select-province", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("provinceChanged", function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_202_Template_skr_select_province_provinceChanged_8_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r51);

            var ctx_r50 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

            return ctx_r50.onChangeProvince($event, "father");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](9, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](10, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](11, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](12, " Regency ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](13, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](14, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](15, " Kabupaten/Kota ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](16, "skr-select-regency", 58);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("regencyChanged", function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_202_Template_skr_select_regency_regencyChanged_16_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r51);

            var ctx_r52 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

            return ctx_r52.onChangeRegency($event, "father");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](17, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](18, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](19, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](20, " Sub District ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](21, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](22, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](23, " Kecamatan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](24, "skr-select-subdistrict", 59);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("subdistrictChanged", function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_202_Template_skr_select_subdistrict_subdistrictChanged_24_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r51);

            var ctx_r53 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

            return ctx_r53.onChangeSubdistrict($event, "father");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](25, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](26, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](27, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](28, " Village ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](29, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](30, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](31, " Kelurahan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](32, "skr-select-village", 60);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("villageChanged", function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_202_Template_skr_select_village_villageChanged_32_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r51);

            var ctx_r54 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

            return ctx_r54.onChangeVillage($event, "father");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("province_id", ctx_r14.parents.father ? +ctx_r14.parents.father.province_id : null)("localStorageName", "client.father_edit_profile.province");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("isDisabled", !ctx_r14.parentForm.get("father").get("province_id").value)("province_id", ctx_r14.parentForm.get("father").get("province_id").value)("regency_id", ctx_r14.parents.father ? +ctx_r14.parents.father.regency_id : null)("localStorageName", "client.father_edit_profile.regency");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("isDisabled", !ctx_r14.parentForm.get("father").get("regency_id").value)("regency_id", ctx_r14.parentForm.get("father").get("regency_id").value)("subdistrict_id", ctx_r14.parents.father ? +ctx_r14.parents.father.subdistrict_id : null)("localStorageName", "client.father_edit_profile.subdistrict");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("isDisabled", !ctx_r14.parentForm.get("father").get("subdistrict_id").value)("subdistrict_id", ctx_r14.parentForm.get("father").get("subdistrict_id").value)("village_id", ctx_r14.parents.father ? +ctx_r14.parents.father.village_id : null)("localStorageName", "client.father_edit_profile.village");
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_203_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](2, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4, " Sub District ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](6, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](7, " Kecamatan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](8, "input", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](10, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](11, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](12, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](13, " Village ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](14, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](15, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](16, " Kelurahan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](17, "input", 62);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](18, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_sub_district"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](18, 4, "other.menu_admission.candidate.add.external.parent_profile.input_village"));
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_213_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.postal_code_required"), " ");
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_213_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_213_span_1_Template, 3, 3, "span", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r16.parentForm.get("father").get("postal_code").errors["required"]);
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_277_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.email_required"), " ");
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_277_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_277_span_1_Template, 3, 3, "span", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r17.parentForm.get("mother").get("email").errors["required"]);
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_278_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.invalid_email_format"), " ");
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_278_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_278_span_1_Template, 3, 3, "span", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r18.parentForm.get("mother").get("email").errors["email"]);
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_291_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.mother_name_required"), " ");
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_291_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_291_span_1_Template, 3, 3, "span", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r19.parentForm.get("mother").get("parent_name").errors["required"]);
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_300_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.religion_required"), " ");
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_300_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_300_span_1_Template, 3, 3, "span", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r20.parentForm.get("mother").get("religion_id").errors["required"]);
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_309_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.nationality_required"), " ");
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_309_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_309_span_1_Template, 3, 3, "span", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r21.parentForm.get("mother").get("nationality_id").errors["required"]);
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_319_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.place_of_birth_required"), " ");
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_319_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_319_span_1_Template, 3, 3, "span", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r22 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r22.parentForm.get("mother").get("place_of_birth").errors["required"]);
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_331_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.date_of_birth_required"), " ");
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_331_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_331_span_1_Template, 3, 3, "span", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r24.parentForm.get("mother").get("date_of_birth").errors["required"]);
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_431_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.full_address_required"), " ");
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_431_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_431_span_1_Template, 3, 3, "span", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r27.parentForm.get("mother").get("address").errors["required"]);
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_450_Template(rf, ctx) {
        if (rf & 1) {
          var _r65 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](2, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4, " Province ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](6, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](7, " Provinsi ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](8, "skr-select-province", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("provinceChanged", function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_450_Template_skr_select_province_provinceChanged_8_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r65);

            var ctx_r64 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

            return ctx_r64.onChangeProvince($event, "mother");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](9, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](10, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](11, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](12, " Regency ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](13, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](14, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](15, " Kabupaten/Kota ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](16, "skr-select-regency", 58);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("regencyChanged", function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_450_Template_skr_select_regency_regencyChanged_16_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r65);

            var ctx_r66 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

            return ctx_r66.onChangeRegency($event, "mother");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](17, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](18, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](19, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](20, " Sub District ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](21, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](22, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](23, " Kecamatan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](24, "skr-select-subdistrict", 59);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("subdistrictChanged", function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_450_Template_skr_select_subdistrict_subdistrictChanged_24_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r65);

            var ctx_r67 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

            return ctx_r67.onChangeSubdistrict($event, "mother");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](25, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](26, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](27, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](28, " Village ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](29, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](30, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](31, " Kelurahan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](32, "skr-select-village", 60);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("villageChanged", function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_450_Template_skr_select_village_villageChanged_32_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r65);

            var ctx_r68 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

            return ctx_r68.onChangeVillage($event, "mother");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("province_id", ctx_r28.parents.mother ? +ctx_r28.parents.mother.province_id : null)("localStorageName", "client.mother_edit_profile.province");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("isDisabled", !ctx_r28.parentForm.get("mother").get("province_id").value)("province_id", ctx_r28.parentForm.get("mother").get("province_id").value)("regency_id", ctx_r28.parents.mother ? +ctx_r28.parents.mother.regency_id : null)("localStorageName", "client.mother_edit_profile.regency");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("isDisabled", !ctx_r28.parentForm.get("mother").get("regency_id").value)("regency_id", ctx_r28.parentForm.get("mother").get("regency_id").value)("subdistrict_id", ctx_r28.parents.mother ? +ctx_r28.parents.mother.subdistrict_id : null)("localStorageName", "client.mother_edit_profile.subdistrict");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("isDisabled", !ctx_r28.parentForm.get("mother").get("subdistrict_id").value)("subdistrict_id", ctx_r28.parentForm.get("mother").get("subdistrict_id").value)("village_id", ctx_r28.parents.mother ? +ctx_r28.parents.mother.village_id : null)("localStorageName", "client.mother_edit_profile.village");
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_451_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](2, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4, " Sub District ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](6, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](7, " Kecamatan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](8, "input", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](10, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](11, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](12, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](13, " Village ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](14, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](15, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](16, " Kelurahan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](17, "input", 62);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](18, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_sub_district"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](18, 4, "other.menu_admission.candidate.add.external.parent_profile.input_village"));
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_461_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.postal_code_required"), " ");
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_461_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_461_span_1_Template, 3, 3, "span", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r30 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r30.parentForm.get("mother").get("postal_code").errors["required"]);
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_523_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.email_required"), " ");
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_523_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_523_span_1_Template, 3, 3, "span", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r31 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r31.parentForm.get("guardian").get("email").errors["required"]);
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_524_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.invalid_email_format"), " ");
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_524_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_524_span_1_Template, 3, 3, "span", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r32 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r32.parentForm.get("guardian").get("email").errors["email"]);
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_span_529_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_span_533_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_span_541_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_span_545_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_697_Template(rf, ctx) {
        if (rf & 1) {
          var _r73 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](2, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4, " Province ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](6, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](7, " Provinsi ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](8, "skr-select-province", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("provinceChanged", function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_697_Template_skr_select_province_provinceChanged_8_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r73);

            var ctx_r72 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

            return ctx_r72.onChangeProvince($event, "guardian");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](9, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](10, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](11, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](12, " Regency ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](13, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](14, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](15, " Kabupaten/Kota ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](16, "skr-select-regency", 58);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("regencyChanged", function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_697_Template_skr_select_regency_regencyChanged_16_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r73);

            var ctx_r74 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

            return ctx_r74.onChangeRegency($event, "guardian");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](17, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](18, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](19, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](20, " Sub District ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](21, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](22, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](23, " Kecamatan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](24, "skr-select-subdistrict", 59);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("subdistrictChanged", function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_697_Template_skr_select_subdistrict_subdistrictChanged_24_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r73);

            var ctx_r75 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

            return ctx_r75.onChangeSubdistrict($event, "guardian");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](25, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](26, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](27, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](28, " Village ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](29, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](30, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](31, " Kelurahan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](32, "skr-select-village", 60);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("villageChanged", function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_697_Template_skr_select_village_villageChanged_32_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r73);

            var ctx_r76 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

            return ctx_r76.onChangeVillage($event, "guardian");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r40 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("province_id", ctx_r40.parents.guardian ? +ctx_r40.parents.guardian.province_id : null)("localStorageName", "client.guardian_edit_profile.province");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("isDisabled", !ctx_r40.parentForm.get("guardian").get("province_id").value)("province_id", ctx_r40.parentForm.get("guardian").get("province_id").value)("regency_id", ctx_r40.parents.guardian ? +ctx_r40.parents.guardian.regency_id : null)("localStorageName", "client.guardian_edit_profile.regency");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("isDisabled", !ctx_r40.parentForm.get("guardian").get("regency_id").value)("regency_id", ctx_r40.parentForm.get("guardian").get("regency_id").value)("subdistrict_id", ctx_r40.parents.guardian ? +ctx_r40.parents.guardian.subdistrict_id : null)("localStorageName", "client.guardian_edit_profile.subdistrict");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("isDisabled", !ctx_r40.parentForm.get("guardian").get("subdistrict_id").value)("subdistrict_id", ctx_r40.parentForm.get("guardian").get("subdistrict_id").value)("village_id", ctx_r40.parents.guardian ? +ctx_r40.parents.guardian.village_id : null)("localStorageName", "client.guardian_edit_profile.village");
        }
      }

      function InformationV2ProfileParentEditComponent_nb_card_2_ng_container_698_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](2, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4, " Sub District ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](6, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](7, " Kecamatan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](8, "input", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](10, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](11, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](12, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](13, " Village ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](14, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](15, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](16, " Kelurahan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](17, "input", 62);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](18, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](9, 2, "other.menu_admission.candidate.add.external.parent_profile.input_sub_district"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](18, 4, "other.menu_admission.candidate.add.external.parent_profile.input_village"));
        }
      }

      var _c0 = function _c0(a0, a1, a7, a8) {
        return {
          title: a0,
          text: a1,
          showCloseButton: true,
          showCancelButton: true,
          icon: "warning",
          confirmButtonColor: "#3085d6",
          cancelButtonColor: "#cc8800",
          confirmButtonText: a7,
          cancelButtonText: a8,
          reverseButtons: true
        };
      };

      function InformationV2ProfileParentEditComponent_nb_card_2_Template(rf, ctx) {
        if (rf & 1) {
          var _r78 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "nb-card");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "nb-card-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](2, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "nb-tabset");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](4, "nb-tab", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](5, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](6, "div", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](7, "nb-accordion", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](8, "nb-accordion-item", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](9, "nb-accordion-item-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](10, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](11, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](12, "Father Identity");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](13, "span", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](14, "Identitas Ayah");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](15, "nb-accordion-item-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](16, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](17, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](18, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](19, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](20, " Email Address ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](21, "span", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](22, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](23, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](24, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](25, " Alamat Email ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](26, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](27, "input", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](28, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](29, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_29_Template, 2, 1, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](30, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_30_Template, 2, 1, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](31, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](32, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](33, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](34, " Father Name ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](35, "span", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](36, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](37, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](38, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](39, " Nama Ayah ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](40, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](41, "input", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](42, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](43, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_43_Template, 2, 1, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](44, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](45, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](46, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](47, " Religion ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](48, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](49, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](50, " Agama ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](51, "skr-select-religion", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("religionChanged", function InformationV2ProfileParentEditComponent_nb_card_2_Template_skr_select_religion_religionChanged_51_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r78);

            var ctx_r77 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();

            return ctx_r77.onChangeReligion($event, "father");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](52, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_52_Template, 2, 1, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](53, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](54, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](55, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](56, " Nationality ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](57, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](58, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](59, " Kebangsaan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](60, "skr-select-nationality", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("nationalityChanged", function InformationV2ProfileParentEditComponent_nb_card_2_Template_skr_select_nationality_nationalityChanged_60_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r78);

            var ctx_r79 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();

            return ctx_r79.onChangeNationality($event, "father");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](61, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_61_Template, 2, 1, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](62, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](63, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](64, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](65, " Place of Birth ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](66, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](67, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](68, " Tempat Lahir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](69, "input", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](70, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](71, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_71_Template, 2, 1, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](72, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](73, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](74, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](75, " Date of Birth ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](76, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](77, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](78, " Tanggal Lahir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](79, "input", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("keydown", function InformationV2ProfileParentEditComponent_nb_card_2_Template_input_keydown_79_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](80, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](81, "nb-datepicker", 22, 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](83, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_83_Template, 2, 1, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](84, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](85, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](86, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](87, " Nationality ID ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](88, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](89, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](90, " Nomor Induk Kependudukan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](91, "input", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](92, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](93, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](94, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](95, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](96, " Education ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](97, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](98, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](99, " Pendidikan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](100, "ng-select", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](101, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](102, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](103, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](104, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](105, " Passport Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](106, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](107, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](108, " Nomor Paspor ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](109, "input", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](110, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](111, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](112, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](113, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](114, " Expiry Date ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](115, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](116, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](117, " Tanggal Berakhir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](118, "input", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("keydown", function InformationV2ProfileParentEditComponent_nb_card_2_Template_input_keydown_118_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](119, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](120, "nb-datepicker", 22, 28);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](122, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](123, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](124, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](125, " Kitas Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](126, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](127, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](128, " Nomor Kitas ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](129, "input", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](130, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](131, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](132, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](133, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](134, " Expiry Date ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](135, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](136, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](137, " Tanggal Berakhir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](138, "input", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("keydown", function InformationV2ProfileParentEditComponent_nb_card_2_Template_input_keydown_138_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](139, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](140, "nb-datepicker", 22, 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](142, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](143, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](144, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](145, " Phone Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](146, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](147, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](148, " Nomor Telepon ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](149, "input", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](150, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](151, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](152, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](153, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](154, " Cellular Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](155, "span", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](156, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](157, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](158, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](159, " Nomor Handphone ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](160, "input", 33);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](161, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](162, "nb-accordion-item");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](163, "nb-accordion-item-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](164, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](165, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](166, "Father Address Information");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](167, "span", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](168, "Informasi Alamat Ayah");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](169, "nb-accordion-item-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](170, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](171, "div", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](172, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](173, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](174, " Full Address ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](175, "span", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](176, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](177, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](178, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](179, " Alamat Lengkap ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](180, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](181, "textarea", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](182, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](183, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_183_Template, 2, 1, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](184, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](185, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](186, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](187, " NEIGHBOURHOOD NUMBER ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](188, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](189, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](190, " NOMOR RUKUN TETANGGA ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](191, "input", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](192, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](193, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](194, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](195, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](196, " HAMLET NUMBER ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](197, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](198, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](199, " NO RUKUN WARGA ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](200, "input", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](201, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](202, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_202_Template, 33, 14, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](203, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_203_Template, 19, 6, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](204, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](205, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](206, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](207, " Postal Code ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](208, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](209, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](210, " Kode Pos ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](211, "input", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](212, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](213, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_213_Template, 2, 1, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](214, "nb-accordion-item");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](215, "nb-accordion-item-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](216, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](217, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](218, "Father Employment");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](219, "span", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](220, "Pekerjaan Ayah");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](221, "nb-accordion-item-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](222, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](223, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](224, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](225, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](226, " Company ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](227, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](228, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](229, " Perusahaan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](230, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](231, "input", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](232, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](233, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](234, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](235, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](236, " Job Title ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](237, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](238, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](239, " Pekerjaan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](240, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](241, "input", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](242, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](243, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](244, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](245, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](246, " Salary Range ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](247, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](248, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](249, " Kisaran Upah ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](250, "ng-select", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](251, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](252, "nb-tab", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](253, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](254, "div", 42);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](255, "nb-accordion", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](256, "nb-accordion-item", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](257, "nb-accordion-item-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](258, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](259, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](260, "Mother Identity");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](261, "span", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](262, "Identitas Ibu");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](263, "nb-accordion-item-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](264, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](265, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](266, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](267, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](268, " Email Address ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](269, "span", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](270, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](271, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](272, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](273, " Alamat Email ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](274, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](275, "input", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](276, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](277, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_277_Template, 2, 1, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](278, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_278_Template, 2, 1, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](279, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](280, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](281, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](282, " Mother Name ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](283, "span", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](284, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](285, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](286, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](287, " Nama Ibu ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](288, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](289, "input", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](290, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](291, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_291_Template, 2, 1, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](292, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](293, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](294, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](295, " Religion ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](296, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](297, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](298, " Agama ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](299, "skr-select-religion", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("religionChanged", function InformationV2ProfileParentEditComponent_nb_card_2_Template_skr_select_religion_religionChanged_299_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r78);

            var ctx_r83 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();

            return ctx_r83.onChangeReligion($event, "mother");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](300, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_300_Template, 2, 1, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](301, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](302, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](303, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](304, " Nationality ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](305, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](306, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](307, " Kebangsaan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](308, "skr-select-nationality", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("nationalityChanged", function InformationV2ProfileParentEditComponent_nb_card_2_Template_skr_select_nationality_nationalityChanged_308_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r78);

            var ctx_r84 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();

            return ctx_r84.onChangeNationality($event, "mother");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](309, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_309_Template, 2, 1, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](310, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](311, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](312, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](313, " Place of Birth ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](314, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](315, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](316, " Tempat Lahir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](317, "input", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](318, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](319, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_319_Template, 2, 1, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](320, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](321, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](322, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](323, " Date of Birth ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](324, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](325, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](326, " Tanggal Lahir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](327, "input", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("keydown", function InformationV2ProfileParentEditComponent_nb_card_2_Template_input_keydown_327_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](328, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](329, "nb-datepicker", 22, 43);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](331, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_331_Template, 2, 1, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](332, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](333, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](334, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](335, " Nationality ID ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](336, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](337, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](338, " Nomor Induk Kependudukan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](339, "input", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](340, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](341, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](342, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](343, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](344, " Education ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](345, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](346, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](347, " Pendidikan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](348, "ng-select", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](349, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](350, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](351, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](352, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](353, " Passport Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](354, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](355, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](356, " Nomor Paspor ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](357, "input", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](358, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](359, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](360, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](361, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](362, " Expiry Date ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](363, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](364, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](365, " Tanggal Berakhir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](366, "input", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("keydown", function InformationV2ProfileParentEditComponent_nb_card_2_Template_input_keydown_366_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](367, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](368, "nb-datepicker", 22, 44);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](370, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](371, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](372, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](373, " Kitas Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](374, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](375, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](376, " Nomor Kitas ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](377, "input", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](378, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](379, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](380, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](381, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](382, " Expiry Date ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](383, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](384, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](385, " Tanggal Berakhir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](386, "input", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("keydown", function InformationV2ProfileParentEditComponent_nb_card_2_Template_input_keydown_386_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](387, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](388, "nb-datepicker", 22, 45);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](390, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](391, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](392, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](393, " Phone Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](394, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](395, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](396, " Nomor Telepon ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](397, "input", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](398, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](399, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](400, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](401, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](402, " Cellular Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](403, "span", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](404, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](405, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](406, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](407, " Nomor Handphone ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](408, "input", 33);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](409, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](410, "nb-accordion-item");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](411, "nb-accordion-item-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](412, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](413, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](414, "Mother Address Information");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](415, "span", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](416, "Informasi Alamat Ibu");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](417, "nb-accordion-item-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](418, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](419, "div", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](420, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](421, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](422, " Full Address ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](423, "span", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](424, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](425, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](426, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](427, " Alamat Lengkap ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](428, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](429, "textarea", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](430, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](431, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_431_Template, 2, 1, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](432, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](433, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](434, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](435, " NEIGHBOURHOOD NUMBER ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](436, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](437, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](438, " NOMOR RUKUN TETANGGA ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](439, "input", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](440, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](441, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](442, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](443, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](444, " HAMLET NUMBER ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](445, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](446, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](447, " NO RUKUN WARGA ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](448, "input", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](449, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](450, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_450_Template, 33, 14, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](451, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_451_Template, 19, 6, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](452, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](453, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](454, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](455, " Postal Code ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](456, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](457, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](458, " Kode Pos ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](459, "input", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](460, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](461, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_461_Template, 2, 1, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](462, "nb-accordion-item");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](463, "nb-accordion-item-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](464, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](465, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](466, "Mother Employment");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](467, "span", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](468, "Pekerjaan Ibu");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](469, "nb-accordion-item-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](470, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](471, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](472, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](473, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](474, " Company ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](475, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](476, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](477, " Perusahaan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](478, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](479, "input", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](480, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](481, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](482, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](483, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](484, " Job Title ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](485, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](486, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](487, " Pekerjaan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](488, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](489, "input", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](490, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](491, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](492, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](493, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](494, " Salary Range ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](495, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](496, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](497, " Kisaran Upah ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](498, "ng-select", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](499, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](500, "nb-tab", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](501, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](502, "div", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](503, "nb-accordion", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](504, "nb-accordion-item", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](505, "nb-accordion-item-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](506, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](507, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](508, "Guardian Identity");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](509, "span", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](510, "Identitas Wali");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](511, "nb-accordion-item-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](512, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](513, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](514, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](515, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](516, " Email Address ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](517, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](518, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](519, " Alamat Email ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](520, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](521, "input", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](522, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](523, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_523_Template, 2, 1, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](524, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_524_Template, 2, 1, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](525, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](526, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](527, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](528, " Guardian Name ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](529, InformationV2ProfileParentEditComponent_nb_card_2_span_529_Template, 2, 0, "span", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](530, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](531, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](532, " Nama Wali ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](533, InformationV2ProfileParentEditComponent_nb_card_2_span_533_Template, 2, 0, "span", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](534, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](535, "input", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](536, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](537, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](538, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](539, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](540, " Gender ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](541, InformationV2ProfileParentEditComponent_nb_card_2_span_541_Template, 2, 0, "span", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](542, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](543, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](544, " Jenis Kelamin ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](545, InformationV2ProfileParentEditComponent_nb_card_2_span_545_Template, 2, 0, "span", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](546, "ng-select", 48);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](547, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](548, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](549, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](550, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](551, " Religion ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](552, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](553, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](554, " Agama ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](555, "skr-select-religion", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("religionChanged", function InformationV2ProfileParentEditComponent_nb_card_2_Template_skr_select_religion_religionChanged_555_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r78);

            var ctx_r88 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();

            return ctx_r88.onChangeReligion($event, "guardian");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](556, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](557, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](558, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](559, " Place of Birth ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](560, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](561, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](562, " Tempat Lahir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](563, "input", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](564, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](565, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](566, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](567, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](568, " Date of Birth ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](569, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](570, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](571, " Tanggal Lahir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](572, "input", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("keydown", function InformationV2ProfileParentEditComponent_nb_card_2_Template_input_keydown_572_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](573, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](574, "nb-datepicker", 22, 49);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](576, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](577, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](578, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](579, " Nationality ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](580, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](581, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](582, " Kebangsaan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](583, "skr-select-nationality", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("nationalityChanged", function InformationV2ProfileParentEditComponent_nb_card_2_Template_skr_select_nationality_nationalityChanged_583_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r78);

            var ctx_r90 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();

            return ctx_r90.onChangeNationality($event, "guardian");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](584, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](585, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](586, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](587, " Nationality ID ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](588, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](589, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](590, " Nomor Induk Kependudukan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](591, "input", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](592, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](593, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](594, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](595, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](596, " Passport Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](597, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](598, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](599, " Nomor Paspor ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](600, "input", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](601, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](602, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](603, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](604, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](605, " Expiry Date ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](606, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](607, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](608, " Tanggal Berakhir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](609, "input", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("keydown", function InformationV2ProfileParentEditComponent_nb_card_2_Template_input_keydown_609_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](610, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](611, "nb-datepicker", 22, 50);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](613, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](614, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](615, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](616, " Kitas Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](617, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](618, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](619, " Nomor Kitas ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](620, "input", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](621, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](622, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](623, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](624, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](625, " Expiry Date ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](626, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](627, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](628, " Tanggal Berakhir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](629, "input", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("keydown", function InformationV2ProfileParentEditComponent_nb_card_2_Template_input_keydown_629_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](630, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](631, "nb-datepicker", 22, 51);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](633, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](634, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](635, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](636, " Education ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](637, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](638, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](639, " Pendidikan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](640, "ng-select", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](641, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](642, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](643, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](644, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](645, " Phone Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](646, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](647, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](648, " Nomor Telepon ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](649, "input", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](650, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](651, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](652, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](653, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](654, " Cellular Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](655, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](656, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](657, " Nomor Handphone ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](658, "input", 33);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](659, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](660, "nb-accordion-item");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](661, "nb-accordion-item-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](662, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](663, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](664, "Guardian Address Information");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](665, "span", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](666, "Informasi Alamat Wali");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](667, "nb-accordion-item-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](668, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](669, "div", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](670, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](671, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](672, " Full Address ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](673, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](674, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](675, " Alamat Lengkap ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](676, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](677, "textarea", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](678, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](679, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](680, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](681, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](682, " NEIGHBOURHOOD NUMBER ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](683, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](684, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](685, " NOMOR RUKUN TETANGGA ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](686, "input", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](687, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](688, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](689, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](690, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](691, " HAMLET NUMBER ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](692, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](693, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](694, " NO RUKUN WARGA ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](695, "input", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](696, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](697, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_697_Template, 33, 14, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](698, InformationV2ProfileParentEditComponent_nb_card_2_ng_container_698_Template, 19, 6, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](699, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](700, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](701, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](702, " Postal Code ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](703, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](704, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](705, " Kode Pos ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](706, "input", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](707, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](708, "nb-accordion-item");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](709, "nb-accordion-item-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](710, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](711, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](712, "Guardian Employment");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](713, "span", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](714, "Pekerjaan Wali");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](715, "nb-accordion-item-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](716, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](717, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](718, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](719, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](720, " Company ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](721, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](722, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](723, " Perusahaan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](724, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](725, "input", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](726, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](727, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](728, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](729, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](730, " Job Title ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](731, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](732, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](733, " Pekerjaan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](734, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](735, "input", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](736, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](737, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](738, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](739, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](740, " Salary Range ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](741, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](742, "label", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](743, " Kisaran Upah ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](744, "ng-select", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](745, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](746, "hr");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](747, "div", 52);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](748, "button", 53);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("confirm", function InformationV2ProfileParentEditComponent_nb_card_2_Template_button_confirm_748_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r78);

            var ctx_r93 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();

            return ctx_r93.onCancel();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](749, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](750, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](751, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](752, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](753);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](754, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](755, "button", 54);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("confirm", function InformationV2ProfileParentEditComponent_nb_card_2_Template_button_confirm_755_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r78);

            var ctx_r94 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();

            return ctx_r94.onSubmit();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](756, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](757, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](758, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](759, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](760);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](761, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵreference"](82);

          var _r11 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵreference"](121);

          var _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵreference"](141);

          var _r23 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵreference"](330);

          var _r25 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵreference"](369);

          var _r26 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵreference"](389);

          var _r37 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵreference"](575);

          var _r38 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵreference"](612);

          var _r39 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵreference"](632);

          var ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("formGroup", ctx_r2.parentForm);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("tabTitle", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](5, 121, "other.menu_admission.information.profile.father"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](23);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](28, 123, "other.menu_admission.information.profile.input_email_address"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.parentForm.get("father").get("email").touched && ctx_r2.parentForm.get("father").get("email").invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.parentForm.get("father").get("email").touched && ctx_r2.parentForm.get("father").get("email").invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](42, 125, "other.menu_admission.information.profile.input_father_name"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.parentForm.get("father").get("parent_name").touched && ctx_r2.parentForm.get("father").get("parent_name").invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("religion_id", ctx_r2.parents.father ? ctx_r2.parents.father.religion_id : null);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.parentForm.get("father").get("religion_id").touched && ctx_r2.parentForm.get("father").get("religion_id").invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("nationality_id", ctx_r2.parents.father ? ctx_r2.parents.father.nationality_id : null);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.parentForm.get("father").get("nationality_id").touched && ctx_r2.parentForm.get("father").get("nationality_id").invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](70, 127, "other.menu_admission.information.profile.input_place_of_birth"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.parentForm.get("father").get("place_of_birth").touched && ctx_r2.parentForm.get("father").get("place_of_birth").invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("nbDatepicker", _r9)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](80, 129, "other.menu_admission.information.profile.input_date_of_birth"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.parentForm.get("father").get("date_of_birth").touched && ctx_r2.parentForm.get("father").get("date_of_birth").invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](92, 131, "other.menu_admission.information.profile.input_nationality_id"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("items", ctx_r2.educations)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](101, 133, "other.menu_admission.information.profile.select_education"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](110, 135, "other.menu_admission.information.profile.input_passport_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("nbDatepicker", _r11)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](119, 137, "other.menu_admission.information.profile.input_expiry_date"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](130, 139, "other.menu_admission.information.profile.input_kitas_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("nbDatepicker", _r12)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](139, 141, "other.menu_admission.information.profile.input_expiry_date"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](150, 143, "other.menu_admission.information.profile.input_phone_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](161, 145, "other.menu_admission.information.profile.input_cellular_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](21);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](182, 147, "other.menu_admission.information.profile.input_full_address"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.parentForm.get("father").get("address").touched && ctx_r2.parentForm.get("father").get("address").invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](192, 149, "other.menu_admission.information.profile.input_neighbourhood_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](201, 151, "other.menu_admission.information.profile.input_hamlet_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", +ctx_r2.parentForm.get("father").get("nationality_id").value === 109);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", +ctx_r2.parentForm.get("father").get("nationality_id").value !== 109);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](212, 153, "other.menu_admission.information.profile.input_postal_code"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.parentForm.get("father").get("postal_code").touched && ctx_r2.parentForm.get("father").get("postal_code").invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](18);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](232, 155, "other.menu_admission.information.profile.input_company_name"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](242, 157, "other.menu_admission.information.profile.input_job_title"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("items", ctx_r2.salaries)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](251, 159, "other.menu_admission.information.profile.select_salary_range"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("tabTitle", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](253, 161, "other.menu_admission.information.profile.mother"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](23);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](276, 163, "other.menu_admission.information.profile.input_email_address"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.parentForm.get("mother").get("email").touched && ctx_r2.parentForm.get("mother").get("email").invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.parentForm.get("mother").get("email").touched && ctx_r2.parentForm.get("mother").get("email").invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](290, 165, "other.menu_admission.information.profile.input_mother_name"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.parentForm.get("mother").get("parent_name").touched && ctx_r2.parentForm.get("mother").get("parent_name").invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("religion_id", ctx_r2.parents.mother ? ctx_r2.parents.mother.religion_id : null);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.parentForm.get("mother").get("religion_id").touched && ctx_r2.parentForm.get("mother").get("religion_id").invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("nationality_id", ctx_r2.parents.mother ? ctx_r2.parents.mother.nationality_id : null);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.parentForm.get("mother").get("nationality_id").touched && ctx_r2.parentForm.get("mother").get("nationality_id").invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](318, 167, "other.menu_admission.information.profile.input_place_of_birth"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.parentForm.get("mother").get("place_of_birth").touched && ctx_r2.parentForm.get("mother").get("place_of_birth").invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("nbDatepicker", _r23)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](328, 169, "other.menu_admission.information.profile.input_date_of_birth"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.parentForm.get("mother").get("date_of_birth").touched && ctx_r2.parentForm.get("mother").get("date_of_birth").invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](340, 171, "other.menu_admission.information.profile.input_nationality_id"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("items", ctx_r2.educations)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](349, 173, "other.menu_admission.information.profile.select_education"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](358, 175, "other.menu_admission.information.profile.input_passport_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("nbDatepicker", _r25)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](367, 177, "other.menu_admission.information.profile.input_expiry_date"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](378, 179, "other.menu_admission.information.profile.input_kitas_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("nbDatepicker", _r26)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](387, 181, "other.menu_admission.information.profile.input_expiry_date"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](398, 183, "other.menu_admission.information.profile.input_phone_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](409, 185, "other.menu_admission.information.profile.input_cellular_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](21);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](430, 187, "other.menu_admission.information.profile.input_full_address"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.parentForm.get("mother").get("address").touched && ctx_r2.parentForm.get("mother").get("address").invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](440, 189, "other.menu_admission.information.profile.input_neighbourhood_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](449, 191, "other.menu_admission.information.profile.input_hamlet_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", +ctx_r2.parentForm.get("mother").get("nationality_id").value === 109);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", +ctx_r2.parentForm.get("mother").get("nationality_id").value !== 109);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](460, 193, "other.menu_admission.information.profile.input_postal_code"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.parentForm.get("mother").get("postal_code").touched && ctx_r2.parentForm.get("mother").get("postal_code").invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](18);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](480, 195, "other.menu_admission.information.profile.input_company_name"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](490, 197, "other.menu_admission.information.profile.input_job_title"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("items", ctx_r2.salaries)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](499, 199, "other.menu_admission.information.profile.select_salary_range"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("tabTitle", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](501, 201, "other.menu_admission.information.profile.guardian"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](21);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](522, 203, "other.menu_admission.information.profile.input_email_address"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.parentForm.get("guardian").get("email").touched && ctx_r2.parentForm.get("guardian").get("email").invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.parentForm.get("guardian").get("email").touched && ctx_r2.parentForm.get("guardian").get("email").invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.parentForm.get("guardian").controls["parent_name"].value !== null && ctx_r2.parentForm.get("guardian").controls["parent_name"].value !== "" || ctx_r2.parentForm.get("guardian").controls["gender"].value !== null);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.parentForm.get("guardian").controls["parent_name"].value !== null && ctx_r2.parentForm.get("guardian").controls["parent_name"].value !== "" || ctx_r2.parentForm.get("guardian").controls["gender"].value !== null);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](536, 205, "other.menu_admission.information.profile.input_guardian_name"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.parentForm.get("guardian").controls["parent_name"].value !== null && ctx_r2.parentForm.get("guardian").controls["parent_name"].value !== "" || ctx_r2.parentForm.get("guardian").controls["gender"].value !== null);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.parentForm.get("guardian").controls["parent_name"].value !== null && ctx_r2.parentForm.get("guardian").controls["parent_name"].value !== "" || ctx_r2.parentForm.get("guardian").controls["gender"].value !== null);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](547, 207, "other.menu_admission.candidate.add.external.student_profile.select_gender"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("items", ctx_r2.genders);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("religion_id", ctx_r2.parents.guardian ? ctx_r2.parents.guardian.religion_id : null);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](564, 209, "other.menu_admission.information.profile.input_place_of_birth"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("nbDatepicker", _r37)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](573, 211, "other.menu_admission.information.profile.input_date_of_birth"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("nationality_id", ctx_r2.parents.guardian ? ctx_r2.parents.guardian.nationality_id : null);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](592, 213, "other.menu_admission.information.profile.input_nationality_id"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](601, 215, "other.menu_admission.information.profile.input_passport_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("nbDatepicker", _r38)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](610, 217, "other.menu_admission.information.profile.input_expiry_date"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](621, 219, "other.menu_admission.information.profile.input_kitas_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("nbDatepicker", _r39)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](630, 221, "other.menu_admission.information.profile.input_expiry_date"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("items", ctx_r2.educations)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](641, 223, "other.menu_admission.information.profile.select_education"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](650, 225, "other.menu_admission.information.profile.input_phone_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](659, 227, "other.menu_admission.information.profile.input_cellular_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](19);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](678, 229, "other.menu_admission.information.profile.input_full_address"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](687, 231, "other.menu_admission.information.profile.input_neighbourhood_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](696, 233, "other.menu_admission.information.profile.input_hamlet_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", +ctx_r2.parentForm.get("guardian").get("nationality_id").value === 109);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", +ctx_r2.parentForm.get("guardian").get("nationality_id").value !== 109);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](707, 235, "other.menu_admission.information.profile.input_postal_code"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](19);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](726, 237, "other.menu_admission.information.profile.input_company_name"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](736, 239, "other.menu_admission.information.profile.input_job_title"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("items", ctx_r2.salaries)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](745, 241, "other.menu_admission.information.profile.select_salary_range"));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r2.loading.save)("swal", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpureFunction4"](263, _c0, _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](749, 243, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](750, 245, "other.menu_admission.batch.add.your_change_will_not_be_saved"), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](751, 247, "other.menu_admission.batch.add.yes"), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](752, 249, "main.cancel")));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](754, 251, "main.cancel"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r2.parentForm.invalid || ctx_r2.loading.save)("nbSpinner", ctx_r2.loading.save)("swal", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpureFunction4"](268, _c0, _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](756, 253, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](757, 255, "other.menu_admission.batch.edit.submit_update_profile_confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](758, 257, "OK"), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](759, 259, "main.cancel")));

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](761, 261, "main.save"), " ");
        }
      }

      var _InformationV2ProfileParentEditComponent = /*#__PURE__*/function () {
        function _InformationV2ProfileParentEditComponent(router, route, admissionService, toastr, ref) {
          _classCallCheck(this, _InformationV2ProfileParentEditComponent);

          this.router = router;
          this.route = route;
          this.admissionService = admissionService;
          this.toastr = toastr;
          this.ref = ref;
          this.loading = {
            profile: false,
            save: false
          };
          this.subscription = {
            profile: null,
            save: null
          };
          this.error = null;
          this.educations = [{
            education: 'None'
          }, {
            education: 'SD'
          }, {
            education: 'SMP'
          }, {
            education: 'SMA'
          }, {
            education: 'D3'
          }, {
            education: 'D4/S1'
          }, {
            education: 'S2'
          }, {
            education: 'S3'
          }];
          this.salaries = [{
            salary_range: '< Rp 1.000.000'
          }, {
            salary_range: 'Rp 1.000.000 - Rp. 3.000.000'
          }, {
            salary_range: 'Rp 3.000.000 - Rp. 5.000.000'
          }, {
            salary_range: '> Rp. 5.000.000'
          }];
          this.genders = [{
            label: 'Male',
            value: 'M'
          }, {
            label: 'Female',
            value: 'F'
          }];
          this.parents = {
            father: null,
            mother: null,
            guardian: null
          };
          this.candidateId = null;
        }

        return _createClass(_InformationV2ProfileParentEditComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.getParams();
            this.initParentForm();
          }
        }, {
          key: "getParams",
          value: function getParams() {
            var _this6 = this;

            this.route.params.subscribe(function (params) {
              var candidateId = +params.candidate_id;
              candidateId ? _this6.getCandidateDetailById(candidateId) : _this6.getCandidateDetailByUuid();
            });
          }
        }, {
          key: "getCandidateDetailById",
          value: function getCandidateDetailById(candidateId) {
            var _this7 = this;

            if (this.subscription.profile) {
              this.subscription.profile.unsubscribe();
            }

            this.loading.profile = true;
            this.subscription.profile = this.admissionService.candidateDetail(candidateId).subscribe(function (res) {
              if (res.status) {
                _this7.candidateId = res.data.candidate.candidate_id;
                _this7.parents = res.data.parents;

                _this7.patchValue();
              } else {
                _this7.error = res.message;

                _this7.toastr.danger(_this7.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this7.loading.profile = false;

              _this7.ref.detectChanges();
            }, function (err) {
              _this7.error = _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error;

              _this7.toastr.danger(_this7.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this7.loading.profile = false;

              _this7.ref.detectChanges();
            });
          }
        }, {
          key: "getCandidateDetailByUuid",
          value: function getCandidateDetailByUuid() {
            var _this8 = this;

            if (this.subscription.profile) {
              this.subscription.profile.unsubscribe();
            }

            this.loading.profile = true;
            this.subscription.profile = this.admissionService.candidateMe().subscribe(function (res) {
              if (res.status) {
                _this8.candidateId = res.data.candidate.candidate_id;
                _this8.parents = res.data.parents;

                _this8.patchValue();
              } else {
                _this8.error = res.message;

                _this8.toastr.danger(_this8.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this8.loading.profile = false;

              _this8.ref.detectChanges();
            }, function (err) {
              _this8.error = _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error;

              _this8.toastr.danger(_this8.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this8.loading.profile = false;

              _this8.ref.detectChanges();
            });
          }
        }, {
          key: "initParentForm",
          value: function initParentForm() {
            this.parentForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormGroup({
              father: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormGroup({
                email: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null, [_angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.email]),
                parent_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required),
                religion_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                place_of_birth: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                date_of_birth: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                identification_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                nationality_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(109),
                passport_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                passport_expiry_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                kitas_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                kitas_expiry_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                education: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                phone_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                cellular_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required),
                address: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required),
                neighbourhood_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                hamlet_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                province_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                regency_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                subdistrict_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                village_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                urban_village: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                sub_district: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                postal_code: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                employment_company: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                job_title: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                salary_range: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null)
              }),
              mother: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormGroup({
                email: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null, [_angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.email]),
                parent_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required),
                religion_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                place_of_birth: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                date_of_birth: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                identification_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                nationality_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(109),
                passport_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                passport_expiry_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                kitas_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                kitas_expiry_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                education: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                phone_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                cellular_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required),
                address: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required),
                neighbourhood_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                hamlet_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                province_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                regency_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                subdistrict_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                village_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                urban_village: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                sub_district: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                postal_code: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                employment_company: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                job_title: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                salary_range: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null)
              }),
              guardian: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormGroup({
                email: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null, [_angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.email]),
                parent_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                gender: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                religion_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                place_of_birth: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                date_of_birth: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                identification_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                nationality_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(109),
                passport_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                passport_expiry_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                kitas_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                kitas_expiry_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                education: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                phone_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                cellular_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                address: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                neighbourhood_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                hamlet_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                province_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                regency_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                subdistrict_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                village_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                urban_village: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                sub_district: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                postal_code: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                employment_company: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                job_title: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
                salary_range: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null)
              })
            });
          }
        }, {
          key: "patchValue",
          value: function patchValue() {
            if (this.parents.father) {
              this.parentForm.get('father').patchValue({
                email: this.parents.father ? this.parents.father.email : null,
                parent_name: this.parents.father ? this.parents.father.parent_name : null,
                religion_id: this.parents.father ? this.parents.father.religion_id : null,
                date_of_birth: this.parents.father.date_of_birth ? new Date(this.parents.father.date_of_birth) : null,
                place_of_birth: this.parents.father ? this.parents.father.place_of_birth : null,
                nationality_id: this.parents.father ? this.parents.father.nationality_id : null,
                identification_number: this.parents.father ? this.parents.father.identification_number : null,
                education: this.parents.father ? this.parents.father.education : null,
                address: this.parents.father ? this.parents.father.address : null,
                urban_village: this.parents.father ? this.parents.father.urban_village : null,
                sub_district: this.parents.father ? this.parents.father.sub_district : null,
                postal_code: this.parents.father ? this.parents.father.postal_code : null,
                employment_company: this.parents.father ? this.parents.father.employment_company : null,
                job_title: this.parents.father ? this.parents.father.job_title : null,
                salary_range: this.parents.father ? this.parents.father.salary_range : null,
                hamlet_number: this.parents.father ? this.parents.father.hamlet_number : null,
                province_id: this.parents.father ? this.parents.father.province_id : null,
                regency_id: this.parents.father ? this.parents.father.regency_id : null,
                subdistrict_id: this.parents.father ? this.parents.father.subdistrict_id : null,
                village_id: this.parents.father ? this.parents.father.village_id : null,
                cellular_number: this.parents.father ? this.parents.father.cellular_number : null,
                neighbourhood_number: this.parents.father ? this.parents.father.neighbourhood_number : null,
                kitas_expiry_date: this.parents.father.kitas_expiry_date ? new Date(this.parents.father.kitas_expiry_date) : null,
                kitas_number: this.parents.father ? this.parents.father.kitas_number : null,
                passport_expiry_date: this.parents.father.passport_expiry_date ? new Date(this.parents.father.passport_expiry_date) : null,
                passport_number: this.parents.father ? this.parents.father.passport_number : null,
                phone_number: this.parents.father ? this.parents.father.phone_number : null
              });
            }

            if (this.parents.mother) {
              this.parentForm.get('mother').patchValue({
                email: this.parents.mother ? this.parents.mother.email : null,
                parent_name: this.parents.mother ? this.parents.mother.parent_name : null,
                religion_id: this.parents.mother ? this.parents.mother.religion_id : null,
                date_of_birth: this.parents.mother.date_of_birth ? new Date(this.parents.mother.date_of_birth) : null,
                place_of_birth: this.parents.mother ? this.parents.mother.place_of_birth : null,
                nationality_id: this.parents.mother ? this.parents.mother.nationality_id : null,
                identification_number: this.parents.mother ? this.parents.mother.identification_number : null,
                education: this.parents.mother ? this.parents.mother.education : null,
                address: this.parents.mother ? this.parents.mother.address : null,
                urban_village: this.parents.mother ? this.parents.mother.urban_village : null,
                sub_district: this.parents.mother ? this.parents.mother.sub_district : null,
                postal_code: this.parents.mother ? this.parents.mother.postal_code : null,
                employment_company: this.parents.mother ? this.parents.mother.employment_company : null,
                job_title: this.parents.mother ? this.parents.mother.job_title : null,
                salary_range: this.parents.mother ? this.parents.mother.salary_range : null,
                hamlet_number: this.parents.mother ? this.parents.mother.hamlet_number : null,
                province_id: this.parents.mother ? this.parents.mother.province_id : null,
                regency_id: this.parents.mother ? this.parents.mother.regency_id : null,
                subdistrict_id: this.parents.mother ? this.parents.mother.subdistrict_id : null,
                village_id: this.parents.mother ? this.parents.mother.village_id : null,
                cellular_number: this.parents.mother ? this.parents.mother.cellular_number : null,
                neighbourhood_number: this.parents.mother ? this.parents.mother.neighbourhood_number : null,
                kitas_expiry_date: this.parents.mother.kitas_expiry_date ? new Date(this.parents.mother.kitas_expiry_date) : null,
                kitas_number: this.parents.mother ? this.parents.mother.kitas_number : null,
                passport_expiry_date: this.parents.mother.passport_expiry_date ? new Date(this.parents.mother.passport_expiry_date) : null,
                passport_number: this.parents.mother ? this.parents.mother.passport_number : null,
                phone_number: this.parents.mother ? this.parents.mother.phone_number : null
              });
            }

            if (this.parents.guardian) {
              this.parentForm.get('guardian').patchValue({
                email: this.parents.guardian ? this.parents.guardian.email : null,
                parent_name: this.parents.guardian ? this.parents.guardian.parent_name : null,
                gender: this.parents.guardian ? this.parents.guardian.gender === 'FEMALE' ? 'F' : 'M' : null,
                religion_id: this.parents.guardian ? this.parents.guardian.religion_id : null,
                date_of_birth: this.parents.guardian.date_of_birth ? new Date(this.parents.guardian.date_of_birth) : null,
                place_of_birth: this.parents.guardian ? this.parents.guardian.place_of_birth : null,
                nationality_id: this.parents.guardian ? this.parents.guardian.nationality_id : null,
                identification_number: this.parents.guardian ? this.parents.guardian.identification_number : null,
                education: this.parents.guardian ? this.parents.guardian.education : null,
                address: this.parents.guardian ? this.parents.guardian.address : null,
                urban_village: this.parents.guardian ? this.parents.guardian.urban_village : null,
                sub_district: this.parents.guardian ? this.parents.guardian.sub_district : null,
                postal_code: this.parents.guardian ? this.parents.guardian.postal_code : null,
                employment_company: this.parents.guardian ? this.parents.guardian.employment_company : null,
                job_title: this.parents.guardian ? this.parents.guardian.job_title : null,
                salary_range: this.parents.guardian ? this.parents.guardian.salary_range : null,
                hamlet_number: this.parents.guardian ? this.parents.guardian.hamlet_number : null,
                province_id: this.parents.guardian ? this.parents.guardian.province_id : null,
                regency_id: this.parents.guardian ? this.parents.guardian.regency_id : null,
                subdistrict_id: this.parents.guardian ? this.parents.guardian.subdistrict_id : null,
                village_id: this.parents.guardian ? this.parents.guardian.village_id : null,
                cellular_number: this.parents.guardian ? this.parents.guardian.cellular_number : null,
                neighbourhood_number: this.parents.guardian ? this.parents.guardian.neighbourhood_number : null,
                kitas_expiry_date: this.parents.guardian.kitas_expiry_date ? new Date(this.parents.guardian.kitas_expiry_date) : null,
                kitas_number: this.parents.guardian ? this.parents.guardian.kitas_number : null,
                passport_expiry_date: this.parents.guardian.passport_expiry_date ? new Date(this.parents.guardian.passport_expiry_date) : null,
                passport_number: this.parents.guardian ? this.parents.guardian.passport_number : null,
                phone_number: this.parents.guardian ? this.parents.guardian.phone_number : null
              });
            }
          }
        }, {
          key: "onCancel",
          value: function onCancel() {
            this.router.navigate(['../../profile'], {
              relativeTo: this.route
            });
          }
        }, {
          key: "onSubmit",
          value: function onSubmit() {
            var _this9 = this;

            if (this.subscription.save) {
              this.subscription.save.unsubscribe();
            }

            this.loading.save = true;
            this.subscription.save = this.admissionService.candidateParentUpdate(this.candidateId, this.parentForm.value).subscribe(function (res) {
              if (res.status) {
                _this9.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.data_updated, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);

                _this9.onCancel();
              } else {
                _this9.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this9.loading.save = false;

              _this9.ref.detectChanges();
            }, function (err) {
              _this9.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this9.loading.save = false;

              _this9.ref.detectChanges();
            });
          }
        }, {
          key: "onChangeReligion",
          value: function onChangeReligion(item, tag) {
            this.parentForm.get(tag).get('religion_id').setValue(item ? +item.religion_id : null);
          }
        }, {
          key: "onChangeNationality",
          value: function onChangeNationality(item, tag) {
            this.parentForm.get(tag).get('nationality_id').setValue(item ? +item.nationality_id : null);
          }
        }, {
          key: "onChangeProvince",
          value: function onChangeProvince(item, parentType) {
            this.parentForm.get(parentType).get('province_id').setValue(item ? +item.province_id : null);
            this.parentForm.get(parentType).get('regency_id').setValue(null);
            this.parentForm.get(parentType).get('subdistrict_id').setValue(null);
            this.parentForm.get(parentType).get('sub_district').setValue(null);
            this.parentForm.get(parentType).get('village_id').setValue(null);
            this.parentForm.get(parentType).get('urban_village').setValue(null);
          }
        }, {
          key: "onChangeRegency",
          value: function onChangeRegency(item, parentType) {
            this.parentForm.get(parentType).get('regency_id').setValue(item ? +item.regency_id : null);
            this.parentForm.get(parentType).get('subdistrict_id').setValue(null);
            this.parentForm.get(parentType).get('sub_district').setValue(null);
            this.parentForm.get(parentType).get('village_id').setValue(null);
            this.parentForm.get(parentType).get('urban_village').setValue(null);
          }
        }, {
          key: "onChangeSubdistrict",
          value: function onChangeSubdistrict(item, parentType) {
            this.parentForm.get(parentType).get('subdistrict_id').setValue(item ? +item.subdistrict_id : null);
            this.parentForm.get(parentType).get('sub_district').setValue(item ? item.subdistrict_name : null);
            this.parentForm.get(parentType).get('village_id').setValue(null);
            this.parentForm.get(parentType).get('urban_village').setValue(null);
          }
        }, {
          key: "onChangeVillage",
          value: function onChangeVillage(item, parentType) {
            this.parentForm.get(parentType).get('village_id').setValue(item ? +item.village_id : null);
            this.parentForm.get(parentType).get('urban_village').setValue(item ? item.village_name : null);
          }
        }]);
      }();

      _InformationV2ProfileParentEditComponent.ɵfac = function InformationV2ProfileParentEditComponent_Factory(t) {
        return new (t || _InformationV2ProfileParentEditComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_11__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_11__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_1__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_9__.ChangeDetectorRef));
      };

      _InformationV2ProfileParentEditComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineComponent"]({
        type: _InformationV2ProfileParentEditComponent,
        selectors: [["skr-information-profile-parent-edit"]],
        decls: 3,
        vars: 3,
        consts: [["status", "danger", 3, "textContent", 4, "ngIf"], [4, "ngIf"], ["status", "danger", 3, "textContent"], [1, "", 3, "show"], [3, "formGroup"], ["tabIcon", "person-outline", 3, "tabTitle"], ["formGroupName", "father"], ["multi", ""], ["expanded", ""], [1, "text-uppercase"], [1, "font-italic", "d-block"], [1, "row"], [1, "form-group", "col-md-6"], [1, "label"], [1, "text-danger"], [1, "font-italic"], ["formControlName", "email", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formControlName", "parent_name", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], [3, "religion_id", "religionChanged"], [3, "nationality_id", "nationalityChanged"], ["formControlName", "place_of_birth", "fullWidth", "", "nbInput", "", "size", "small", "type", "text", 3, "placeholder"], ["fullWidth", "", "nbInput", "", "formControlName", "date_of_birth", "size", "small", "type", "text", 3, "nbDatepicker", "placeholder", "keydown"], ["format", "MMM, dd yyyy"], ["fatherDatepickerDateBirth", ""], ["fullWidth", "", "nbInput", "", "formControlName", "identification_number", "type", "text", 3, "placeholder"], ["bindLabel", "education", "bindValue", "education", "formControlName", "education", 3, "items", "placeholder"], ["formControlName", "passport_number", "fullWidth", "", "nbInput", "", "size", "small", "type", "text", 3, "placeholder"], ["fullWidth", "", "nbInput", "", "formControlName", "passport_expiry_date", "size", "small", "type", "text", 3, "nbDatepicker", "placeholder", "keydown"], ["fatherPassportExpireDate", ""], ["formControlName", "kitas_number", "fullWidth", "", "nbInput", "", "size", "small", "type", "text", 3, "placeholder"], ["fullWidth", "", "nbInput", "", "formControlName", "kitas_expiry_date", "size", "small", "type", "text", 3, "nbDatepicker", "placeholder", "keydown"], ["fatherKitasExpireDate", ""], ["formControlName", "phone_number", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formControlName", "cellular_number", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], [1, "form-group", "col-md-12"], ["nbInput", "", "fullWidth", "", "rows", "3", "type", "text", "formControlName", "address", 3, "placeholder"], ["formControlName", "neighbourhood_number", "fullWidth", "", "nbInput", "", "size", "small", "type", "number", 3, "placeholder"], ["formControlName", "hamlet_number", "fullWidth", "", "nbInput", "", "size", "small", "type", "number", 3, "placeholder"], ["formControlName", "postal_code", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formControlName", "employment_company", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formControlName", "job_title", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["bindLabel", "salary_range", "bindValue", "salary_range", "formControlName", "salary_range", 3, "items", "placeholder"], ["formGroupName", "mother"], ["motherDatepickerDateBirth", ""], ["motherPassportExpireDate", ""], ["motherKitasExpireDate", ""], ["formGroupName", "guardian"], ["class", "text-danger", 4, "ngIf"], ["bindLabel", "label", "bindValue", "value", "formControlName", "gender", 3, "items", "placeholder"], ["guardianDatepickerDateBirth", ""], ["guardianPassportExpireDate", ""], ["guardianKitasExpireDate", ""], [1, "d-flex", "justify-content-end"], ["nbButton", "", "status", "warning", "type", "button", 1, "mr-3", 3, "disabled", "swal", "confirm"], ["nbButton", "", "status", "success", 3, "disabled", "nbSpinner", "swal", "confirm"], ["class", "form-text text-danger text-xs", 4, "ngIf"], [1, "form-text", "text-danger", "text-xs"], [3, "province_id", "localStorageName", "provinceChanged"], [3, "isDisabled", "province_id", "regency_id", "localStorageName", "regencyChanged"], [3, "isDisabled", "regency_id", "subdistrict_id", "localStorageName", "subdistrictChanged"], [3, "isDisabled", "subdistrict_id", "village_id", "localStorageName", "villageChanged"], ["formControlName", "sub_district", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formControlName", "urban_village", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"]],
        template: function InformationV2ProfileParentEditComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](0, InformationV2ProfileParentEditComponent_nb_alert_0_Template, 1, 1, "nb-alert", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, InformationV2ProfileParentEditComponent_nb_card_1_Template, 3, 1, "nb-card", 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](2, InformationV2ProfileParentEditComponent_nb_card_2_Template, 762, 273, "nb-card", 1);
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.error);

            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.loading.profile);

            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", !ctx.loading.profile && !ctx.error);
          }
        },
        directives: [_angular_common__WEBPACK_IMPORTED_MODULE_13__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbAlertComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbCardBodyComponent, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_2__.StatusLoadingComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormGroupDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbTabsetComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbTabComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormGroupName, _nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbAccordionComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbAccordionItemComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbAccordionItemHeaderComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbAccordionItemBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.DefaultValueAccessor, _nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControlName, _theme_components_select_options_religion_religion_component__WEBPACK_IMPORTED_MODULE_3__.ReligionComponent, _theme_components_select_options_nationality_nationality_component__WEBPACK_IMPORTED_MODULE_4__.NationalityComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbDatepickerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbDatepickerComponent, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_14__.NgSelectComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.NumberValueAccessor, _nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbButtonComponent, _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_15__.SwalDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_12__.NbSpinnerDirective, _theme_components_select_options_select_province_select_province_component__WEBPACK_IMPORTED_MODULE_5__.SelectProvinceComponent, _theme_components_select_options_select_regency_select_regency_component__WEBPACK_IMPORTED_MODULE_6__.SelectRegencyComponent, _theme_components_select_options_select_subdistrict_select_subdistrict_component__WEBPACK_IMPORTED_MODULE_7__.SelectSubdistrictComponent, _theme_components_select_options_select_village_select_village_component__WEBPACK_IMPORTED_MODULE_8__.SelectVillageComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__.TranslatePipe],
        styles: ["nb-accordion-item-body .item-body {\n  overflow-x: hidden !important;\n}\n\n  .ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    98448:
    /*!*******************************************************************************************************************************************************************************************!*\
      !*** ./src/app/pages/admission/information-v2/information-v2-profile/information-v2-profile-siblings/information-v2-profile-siblings-edit/information-profile-siblings-edit.component.ts ***!
      \*******************************************************************************************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "InformationV2ProfileSiblingsEditComponent": function InformationV2ProfileSiblingsEditComponent() {
          return (
            /* binding */
            _InformationV2ProfileSiblingsEditComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../../../@core/data/code */
      93605);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! @sweetalert2/ngx-sweetalert2 */
      38402);
      /* harmony import */


      var _theme_components_select_options_year_level_filtered_year_level_filtered_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../../../../@theme/components/select-options/year-level-filtered/year-level-filtered.component */
      23183);
      /* harmony import */


      var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! @ng-select/ng-select */
      21499);
      /* harmony import */


      var _theme_components_select_options_religion_religion_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../../../../@theme/components/select-options/religion/religion.component */
      51329);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);

      function InformationV2ProfileSiblingsEditComponent_nb_alert_0_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "nb-alert", 3);
        }

        if (rf & 2) {
          var ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("textContent", ctx_r0.error);
        }
      }

      function InformationV2ProfileSiblingsEditComponent_ng_container_3_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](1, "nb-alert", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("textContent", ctx_r1.error);
        }
      }

      function InformationV2ProfileSiblingsEditComponent_ng_container_4_button_11_Template(rf, ctx) {
        if (rf & 1) {
          var _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "button", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function InformationV2ProfileSiblingsEditComponent_ng_container_4_button_11_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r6);

            var ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);

            return ctx_r5.onPopSibling();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1, "-");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        }
      }

      function InformationV2ProfileSiblingsEditComponent_ng_container_4_ng_container_15_ng_container_21_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "span", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.full_name_required"), " ");
        }
      }

      function InformationV2ProfileSiblingsEditComponent_ng_container_4_ng_container_15_ng_container_21_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](1, InformationV2ProfileSiblingsEditComponent_ng_container_4_ng_container_15_ng_container_21_span_1_Template, 3, 3, "span", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var siblingIdx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]().index;

          var ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r9.onGetSibling().at(siblingIdx_r8).get("sibling_name").errors["required"]);
        }
      }

      function InformationV2ProfileSiblingsEditComponent_ng_container_4_ng_container_15_Template(rf, ctx) {
        if (rf & 1) {
          var _r14 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](1, 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](2, "div", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "div", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](4, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](5, "div", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](6, "h6");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](8, "h6", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](10, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](11, "div", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](12, "label", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](13, " Full Name ");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](14, "span", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](15, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](16, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](17, "label", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](18, " Nama Lengkap ");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](19, "input", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](20, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](21, InformationV2ProfileSiblingsEditComponent_ng_container_4_ng_container_15_ng_container_21_Template, 2, 1, "ng-container", 2);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](22, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](23, "div", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](24, "label", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](25, " Year Level ");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](26, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](27, "label", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](28, " Tingkat Sekolah ");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](29, "skr-select-year-level-filtered", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("yearLevelChanged", function InformationV2ProfileSiblingsEditComponent_ng_container_4_ng_container_15_Template_skr_select_year_level_filtered_yearLevelChanged_29_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r14);

            var siblingIdx_r8 = restoredCtx.index;

            var ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);

            return ctx_r13.onChangeYearLevel($event, siblingIdx_r8);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](30, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](31, "div", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](32, "label", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](33, " Gender ");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](34, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](35, "label", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](36, " Jenis Kelamin ");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](37, "ng-select", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](38, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](39, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](40, "div", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](41, "label", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](42, " Religion ");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](43, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](44, "label", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](45, " Agama ");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](46, "skr-select-religion", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("religionChanged", function InformationV2ProfileSiblingsEditComponent_ng_container_4_ng_container_15_Template_skr_select_religion_religionChanged_46_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r14);

            var siblingIdx_r8 = restoredCtx.index;

            var ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);

            return ctx_r15.onChangeReligion($event, siblingIdx_r8);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](47, "div", 28);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](48, "div", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](49, "div", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](50, "label", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](51, " Place of Birth ");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](52, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](53, "label", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](54, " Tempat Lahir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](55, "input", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](56, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](57, "div", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](58, "div", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](59, "label", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](60, " Date of Birth ");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](61, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](62, "label", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](63, " Tanggal Lahir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](64, "input", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("keydown", function InformationV2ProfileSiblingsEditComponent_ng_container_4_ng_container_15_Template_input_keydown_64_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](65, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](66, "nb-datepicker", 32, 33);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](68, "nb-checkbox", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("checkedChange", function InformationV2ProfileSiblingsEditComponent_ng_container_4_ng_container_15_Template_nb_checkbox_checkedChange_68_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r14);

            var siblingIdx_r8 = restoredCtx.index;

            var ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);

            return ctx_r17.checkStudyingSchool(siblingIdx_r8, $event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](69, "p");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](70, "Sibling currently studying at this school ");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](71, "p", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](72, "Saudara kandung sedang belajar di sekolah ini");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](73, "nb-checkbox", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("checkedChange", function InformationV2ProfileSiblingsEditComponent_ng_container_4_ng_container_15_Template_nb_checkbox_checkedChange_73_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r14);

            var siblingIdx_r8 = restoredCtx.index;

            var ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);

            return ctx_r18.checkSameSchoolYear(siblingIdx_r8, $event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](74, "p");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](75, "Sibling also enrolling at this school for the same school year");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](76, "p", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](77, "Saudara kandung juga mendaftar di sekolah ini untuk tahun ajaran yang sama");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var siblingIdx_r8 = ctx.index;

          var _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵreference"](67);

          var ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("formGroupName", siblingIdx_r8);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" Sibling Information ", siblingIdx_r8 + 1, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" Informasi Saudara Kandung ", siblingIdx_r8 + 1, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](20, 12, "other.menu_admission.information.profile.input_full_name"));

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r4.onGetSibling().at(siblingIdx_r8).get("sibling_name").touched && ctx_r4.onGetSibling().at(siblingIdx_r8).get("sibling_name").invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](16);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](38, 14, "other.menu_admission.information.profile.select_gender"))("items", ctx_r4.genders);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](18);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](56, 16, "other.menu_admission.information.profile.input_place_of_birth"));

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](65, 18, "other.menu_admission.information.profile.input_date_of_birth"))("nbDatepicker", _r10);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("checked", ctx_r4.onGetSibling().at(siblingIdx_r8).get("sibling_same_school").value);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("checked", ctx_r4.onGetSibling().at(siblingIdx_r8).get("sibling_same_enrolling").value);
        }
      }

      var _c0 = function _c0(a0, a1, a7, a8) {
        return {
          title: a0,
          text: a1,
          showCloseButton: true,
          showCancelButton: true,
          icon: "warning",
          confirmButtonColor: "#3085d6",
          cancelButtonColor: "#cc8800",
          confirmButtonText: a7,
          cancelButtonText: a8,
          reverseButtons: true
        };
      };

      function InformationV2ProfileSiblingsEditComponent_ng_container_4_Template(rf, ctx) {
        if (rf & 1) {
          var _r20 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "form", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](2, "div", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "div", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](4, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](5, "div", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](6, "h6");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](7, " Sibling Information ");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](8, "h6", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](9, " Informasi Saudara Kandung ");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](10, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](11, InformationV2ProfileSiblingsEditComponent_ng_container_4_button_11_Template, 2, 0, "button", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](12, "button", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function InformationV2ProfileSiblingsEditComponent_ng_container_4_Template_button_click_12_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r20);

            var ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();

            return ctx_r19.onPushSibling();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](13, "+");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](14, 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](15, InformationV2ProfileSiblingsEditComponent_ng_container_4_ng_container_15_Template, 78, 20, "ng-container", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](16, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](17, "div", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](18, "div", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](19, "button", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("confirm", function InformationV2ProfileSiblingsEditComponent_ng_container_4_Template_button_confirm_19_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r20);

            var ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();

            return ctx_r21.onCancel();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](20, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](21, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](22, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](23, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](24);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](25, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](26, "button", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("confirm", function InformationV2ProfileSiblingsEditComponent_ng_container_4_Template_button_confirm_26_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r20);

            var ctx_r22 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();

            return ctx_r22.onSubmit();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](27, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](28, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](29, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](30, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](31);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](32, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("formGroup", ctx_r2.siblingForm);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r2.onGetSibling().length > 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx_r2.onGetSibling().controls);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("disabled", ctx_r2.loading.save)("swal", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpureFunction4"](30, _c0, _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](20, 10, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](21, 12, "other.menu_admission.batch.add.your_change_will_not_be_saved"), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](22, 14, "other.menu_admission.batch.add.yes"), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](23, 16, "main.cancel")));

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](25, 18, "main.cancel"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("nbSpinner", ctx_r2.loading.save)("swal", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpureFunction4"](35, _c0, _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](27, 20, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](28, 22, "other.menu_admission.batch.edit.submit_update_profile_confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](29, 24, "OK"), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](30, 26, "main.cancel")))("disabled", ctx_r2.siblingForm.invalid || ctx_r2.loading.save);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](32, 28, "main.save"), " ");
        }
      }

      var _InformationV2ProfileSiblingsEditComponent = /*#__PURE__*/function () {
        function _InformationV2ProfileSiblingsEditComponent(router, route, admissionService, toastr, ref) {
          _classCallCheck(this, _InformationV2ProfileSiblingsEditComponent);

          this.router = router;
          this.route = route;
          this.admissionService = admissionService;
          this.toastr = toastr;
          this.ref = ref;
          this.loading = {
            profile: false,
            save: false
          };
          this.subscription = {
            profile: null,
            save: null
          };
          this.error = null;
          this.candidate_id = null;
          this.candidateId = null;
          this.genders = ['Male', 'Female'];
          this.removedSiblings = [];
          this.siblings = [];
        }

        return _createClass(_InformationV2ProfileSiblingsEditComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.initSiblingForm();
            this.getParams();
          }
        }, {
          key: "getParams",
          value: function getParams() {
            var _this10 = this;

            this.route.params.subscribe(function (params) {
              var candidateId = +params.candidate_id;
              candidateId ? _this10.getCandidateDetailById(candidateId) : _this10.getCandidateDetailByUuid();
            });
          }
        }, {
          key: "getCandidateDetailById",
          value: function getCandidateDetailById(candidateId) {
            var _this11 = this;

            if (this.subscription.profile) {
              this.subscription.profile.unsubscribe();
            }

            this.loading.profile = true;
            this.subscription.profile = this.admissionService.candidateDetail(candidateId).subscribe(function (res) {
              if (res.status) {
                _this11.candidate_id = res.data.candidate.candidate_id;
                _this11.siblings = res.data.siblings;

                _this11.patchValue();
              } else {
                _this11.error = res.message;

                _this11.toastr.danger(_this11.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this11.loading.profile = false;

              _this11.ref.detectChanges();
            }, function (err) {
              _this11.error = _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error;

              _this11.toastr.danger(_this11.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this11.loading.profile = false;

              _this11.ref.detectChanges();
            });
          }
        }, {
          key: "getCandidateDetailByUuid",
          value: function getCandidateDetailByUuid() {
            var _this12 = this;

            if (this.subscription.profile) {
              this.subscription.profile.unsubscribe();
            }

            this.loading.profile = true;
            this.subscription.profile = this.admissionService.candidateMe().subscribe(function (res) {
              if (res.status) {
                _this12.candidate_id = res.data.candidate.candidate_id;
                _this12.siblings = res.data.siblings;

                _this12.patchValue();
              } else {
                _this12.error = res.message;

                _this12.toastr.danger(_this12.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this12.loading.profile = false;

              _this12.ref.detectChanges();
            }, function (err) {
              _this12.error = _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error;

              _this12.toastr.danger(_this12.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this12.loading.profile = false;

              _this12.ref.detectChanges();
            });
          }
        }, {
          key: "initSiblingForm",
          value: function initSiblingForm() {
            this.siblingForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormGroup({
              siblings: new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormArray([])
            });
          }
        }, {
          key: "patchValue",
          value: function patchValue() {
            var _this13 = this;

            if (this.siblings !== null || this.siblings.length !== 0) {
              this.siblings.forEach(function (sibling) {
                _this13.onPushSibling(sibling);
              });
            }
          }
        }, {
          key: "onNewSibling",
          value: function onNewSibling() {
            var sibling = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            return new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormGroup({
              'candidate_id': new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControl(this.candidate_id),
              'sibling_id': new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControl(sibling ? sibling.sibling_id : null),
              'sibling_name': new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControl(sibling ? sibling.sibling_name : null, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required),
              'year_level_id': new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControl(sibling ? sibling.year_level_id : null),
              'gender': new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControl(sibling ? sibling.gender : null),
              'religion_id': new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControl(sibling ? sibling.religion_id : null),
              'place_of_birth': new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControl(sibling ? sibling.place_of_birth : null),
              'date_of_birth': new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControl(sibling ? new Date(sibling.date_of_birth) : null),
              'sibling_same_school': new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControl(sibling ? sibling.sibling_same_school : false),
              'sibling_same_enrolling': new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControl(sibling ? sibling.sibling_same_enrolling : false)
            });
          }
        }, {
          key: "onGetSibling",
          value: function onGetSibling() {
            return this.siblingForm.controls['siblings'];
          }
        }, {
          key: "onPushSibling",
          value: function onPushSibling() {
            var sibling = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            this.onGetSibling().push(this.onNewSibling(sibling));
          }
        }, {
          key: "onPopSibling",
          value: function onPopSibling() {
            this.removedSiblings.push(this.onGetSibling().at(this.onGetSibling().length - 1).value);
            this.onGetSibling().removeAt(this.onGetSibling().length - 1);
          }
        }, {
          key: "checkStudyingSchool",
          value: function checkStudyingSchool(index, checked) {
            this.onGetSibling().at(index).get('sibling_same_school').setValue(checked);
          }
        }, {
          key: "checkSameSchoolYear",
          value: function checkSameSchoolYear(index, checked) {
            this.onGetSibling().at(index).get('sibling_same_enrolling').setValue(checked);
          }
        }, {
          key: "onCancel",
          value: function onCancel() {
            this.router.navigate(['../../profile'], {
              relativeTo: this.route
            });
          }
        }, {
          key: "onSubmit",
          value: function onSubmit() {
            var _this14 = this;

            if (this.subscription.save) {
              this.subscription.save.unsubscribe();
            }

            this.loading.save = true;
            this.subscription.save = this.admissionService.candidateSiblingUpdate(this.candidate_id, {
              siblings: this.siblingForm.value.siblings,
              removed_siblings: this.removedSiblings.filter(function (i) {
                return i.sibling_id !== null;
              })
            }).subscribe(function (res) {
              if (res.status) {
                _this14.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.data_updated, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);

                _this14.onCancel();
              } else {
                _this14.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this14.loading.save = false;

              _this14.ref.detectChanges();
            }, function (err) {
              _this14.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this14.loading.save = false;

              _this14.ref.detectChanges();
            });
          }
        }, {
          key: "onChangeYearLevel",
          value: function onChangeYearLevel(item, index) {
            this.onGetSibling().at(index).get('year_level_id').setValue(item ? +item.year_level_id : null);
          }
        }, {
          key: "onChangeReligion",
          value: function onChangeReligion(item, index) {
            this.onGetSibling().at(index).get('religion_id').setValue(item ? +item.religion_id : null);
          }
        }]);
      }();

      _InformationV2ProfileSiblingsEditComponent.ɵfac = function InformationV2ProfileSiblingsEditComponent_Factory(t) {
        return new (t || _InformationV2ProfileSiblingsEditComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_1__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_4__.ChangeDetectorRef));
      };

      _InformationV2ProfileSiblingsEditComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
        type: _InformationV2ProfileSiblingsEditComponent,
        selectors: [["skr-information-profile-siblings-edit"]],
        decls: 5,
        vars: 4,
        consts: [["status", "danger", 3, "textContent", 4, "ngIf"], [3, "nbSpinner"], [4, "ngIf"], ["status", "danger", 3, "textContent"], [1, "row", 3, "formGroup"], [1, "col-6"], [1, "row", "ml-2", "d-flex", "justify-content-between"], [1, "form-group"], [1, "text-uppercase"], [1, "font-italic"], ["class", "mr-3", "nbButton", "", "size", "small", "status", "danger", "type", "button", 3, "click", 4, "ngIf"], ["nbButton", "", "size", "small", "type", "button", "status", "success", 3, "click"], ["formArrayName", "siblings"], [4, "ngFor", "ngForOf"], [1, "col-md-12", "mt-4"], [1, "row"], [1, "col-md-6", "text-right"], ["nbButton", "", "status", "warning", "type", "button", 1, "mr-3", 3, "disabled", "swal", "confirm"], ["nbButton", "", "status", "success", 3, "nbSpinner", "swal", "disabled", "confirm"], ["nbButton", "", "size", "small", "status", "danger", "type", "button", 1, "mr-3", 3, "click"], [3, "formGroupName"], [1, "col-12", "mt-5"], [1, "label"], [1, "text-danger"], ["nbInput", "", "fullWidth", "", "type", "text", "formControlName", "sibling_name", 3, "placeholder"], [3, "yearLevelChanged"], ["bindValue", "gender", "bindLabel", "gender", "formControlName", "gender", 3, "placeholder", "items"], [3, "religionChanged"], [1, "row", "d-flex", "justify-content-between"], [1, "form-group", "col-md-6"], ["nbInput", "", "fullWidth", "", "size", "small", "type", "text", "formControlName", "place_of_birth", 3, "placeholder"], ["nbInput", "", "fullWidth", "", "size", "small", "type", "text", "formControlName", "date_of_birth", 3, "placeholder", "nbDatepicker", "keydown"], ["format", "MMM, dd yyyy"], ["datepickerDateBirth", ""], ["formControlName", "sibling_same_school", 3, "checked", "checkedChange"], [1, "font-weight-bold", "mt-n3"], ["formControlName", "sibling_same_enrolling", 3, "checked", "checkedChange"], ["class", "form-text text-danger text-xs", 4, "ngIf"], [1, "form-text", "text-danger", "text-xs"]],
        template: function InformationV2ProfileSiblingsEditComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](0, InformationV2ProfileSiblingsEditComponent_nb_alert_0_Template, 1, 1, "nb-alert", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "nb-card", 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](2, "nb-card-body");

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](3, InformationV2ProfileSiblingsEditComponent_ng_container_3_Template, 2, 1, "ng-container", 2);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](4, InformationV2ProfileSiblingsEditComponent_ng_container_4_Template, 33, 40, "ng-container", 2);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.error);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("nbSpinner", ctx.loading.profile);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.error !== null);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.error === null);
          }
        },
        directives: [_angular_common__WEBPACK_IMPORTED_MODULE_8__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbSpinnerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbCardBodyComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbAlertComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_5__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormGroupDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbButtonComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormArrayName, _angular_common__WEBPACK_IMPORTED_MODULE_8__.NgForOf, _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_9__.SwalDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormGroupName, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControlName, _theme_components_select_options_year_level_filtered_year_level_filtered_component__WEBPACK_IMPORTED_MODULE_2__.YearLevelFilteredComponent, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_10__.NgSelectComponent, _theme_components_select_options_religion_religion_component__WEBPACK_IMPORTED_MODULE_3__.ReligionComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbDatepickerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbDatepickerComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbCheckboxComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_11__.TranslatePipe],
        styles: [".ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    51417:
    /*!****************************************************************************************************************************************************************************************!*\
      !*** ./src/app/pages/admission/information-v2/information-v2-profile/information-v2-profile-student/information-v2-profile-student-edit/information-profile-student-edit.component.ts ***!
      \****************************************************************************************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "InformationV2ProfileStudentEditComponent": function InformationV2ProfileStudentEditComponent() {
          return (
            /* binding */
            _InformationV2ProfileStudentEditComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! tslib */
      65353);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../../../@core/data/code */
      93605);
      /* harmony import */


      var _core_data_file__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../../../../../@core/data/file */
      39545);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../../../../@theme/components/status-loading/status-loading.component */
      43107);
      /* harmony import */


      var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(
      /*! @ng-select/ng-select */
      21499);
      /* harmony import */


      var _theme_components_select_options_religion_religion_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../../../../@theme/components/select-options/religion/religion.component */
      51329);
      /* harmony import */


      var _theme_components_select_options_nationality_nationality_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../../../../@theme/components/select-options/nationality/nationality.component */
      63951);
      /* harmony import */


      var _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(
      /*! @sweetalert2/ngx-sweetalert2 */
      38402);
      /* harmony import */


      var _theme_components_select_options_select_province_select_province_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../../../../@theme/components/select-options/select-province/select-province.component */
      68545);
      /* harmony import */


      var _theme_components_select_options_select_regency_select_regency_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../../../../../../@theme/components/select-options/select-regency/select-regency.component */
      27415);
      /* harmony import */


      var _theme_components_select_options_select_subdistrict_select_subdistrict_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! ../../../../../../@theme/components/select-options/select-subdistrict/select-subdistrict.component */
      88005);
      /* harmony import */


      var _theme_components_select_options_select_village_select_village_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! ../../../../../../@theme/components/select-options/select-village/select-village.component */
      26489);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);

      function InformationV2ProfileStudentEditComponent_nb_alert_0_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](0, "nb-alert", 2);
        }

        if (rf & 2) {
          var ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("textContent", ctx_r0.error);
        }
      }

      function InformationV2ProfileStudentEditComponent_nb_card_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "nb-card");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "nb-card-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "skr-status-loading", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("show", ctx_r1.loading.profile);
        }
      }

      function InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_102_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "span", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.student_full_name_required"), " ");
        }
      }

      function InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_102_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](1, InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_102_span_1_Template, 3, 3, "span", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r3.studentForm.controls["candidate_name"].errors["required"]);
        }
      }

      function InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_114_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "span", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.gender_required"), " ");
        }
      }

      function InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_114_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](1, InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_114_span_1_Template, 3, 3, "span", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r4.studentForm.controls["gender"].errors["required"]);
        }
      }

      function InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_126_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "span", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.place_of_birth_required"), " ");
        }
      }

      function InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_126_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](1, InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_126_span_1_Template, 3, 3, "span", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r5.studentForm.controls["place_of_birth"].errors["required"]);
        }
      }

      function InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_140_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "span", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.date_of_birth_required"), " ");
        }
      }

      function InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_140_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](1, InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_140_span_1_Template, 3, 3, "span", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r7.studentForm.controls["date_of_birth"].errors["required"]);
        }
      }

      function InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_160_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "span", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.religion_required"), " ");
        }
      }

      function InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_160_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](1, InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_160_span_1_Template, 3, 3, "span", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r8.studentForm.controls["religion_id"].errors["required"]);
        }
      }

      function InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_171_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "span", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 1, "other.menu_admission.information.profile.nationality_required"), " ");
        }
      }

      function InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_171_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](1, InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_171_span_1_Template, 3, 3, "span", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r9.studentForm.controls["nationality_id"].errors["required"]);
        }
      }

      function InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_427_Template(rf, ctx) {
        if (rf & 1) {
          var _r21 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](4, " Province ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](7, " Provinsi ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](8, "skr-select-province", 65);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("provinceChanged", function InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_427_Template_skr_select_province_provinceChanged_8_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r21);

            var ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

            return ctx_r20.onChangeProvince($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](9, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](10, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](11, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](12, " Regency ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](13, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](14, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](15, " Kabupaten/Kota ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](16, "skr-select-regency", 66);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("regencyChanged", function InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_427_Template_skr_select_regency_regencyChanged_16_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r21);

            var ctx_r22 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

            return ctx_r22.onChangeRegency($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](17, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](18, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](19, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](20, " Sub District ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](21, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](22, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](23, " Kecamatan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](24, "skr-select-subdistrict", 67);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("subdistrictChanged", function InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_427_Template_skr_select_subdistrict_subdistrictChanged_24_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r21);

            var ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

            return ctx_r23.onChangeSubdistrict($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](25, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](26, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](27, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](28, " Village ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](29, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](30, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](31, " Kelurahan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](32, "skr-select-village", 68);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("villageChanged", function InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_427_Template_skr_select_village_villageChanged_32_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r21);

            var ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

            return ctx_r24.onChangeVillage($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("province_id", ctx_r12.student.province_id)("usingLocalStorage", false);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("isDisabled", !ctx_r12.studentForm.controls["province_id"].value)("province_id", ctx_r12.studentForm.controls["province_id"].value)("regency_id", ctx_r12.student.regency_id)("usingLocalStorage", false);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("isDisabled", !ctx_r12.studentForm.controls["regency_id"].value)("regency_id", ctx_r12.studentForm.controls["regency_id"].value)("subdistrict_id", ctx_r12.student.subdistrict_id)("usingLocalStorage", false);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("isDisabled", !ctx_r12.studentForm.controls["subdistrict_id"].value)("subdistrict_id", ctx_r12.studentForm.controls["subdistrict_id"].value)("village_id", ctx_r12.student.village_id)("usingLocalStorage", false);
        }
      }

      function InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_428_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](4, " Urban Village ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](5, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](7, " Kelurahan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](8, "input", 69);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](10, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](11, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](12, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](13, " Sub District ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](14, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](15, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](16, " Kecamatan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](17, "input", 70);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](18, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](9, 2, "other.menu_admission.information.profile.input_village"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](18, 4, "other.menu_admission.information.profile.input_sub_district"));
        }
      }

      var _c0 = function _c0(a0, a1, a7, a8) {
        return {
          title: a0,
          text: a1,
          showCloseButton: true,
          showCancelButton: true,
          confirmButtonColor: "#3085d6",
          cancelButtonColor: "#cc8800",
          icon: "warning",
          confirmButtonText: a7,
          cancelButtonText: a8,
          reverseButtons: true
        };
      };

      function InformationV2ProfileStudentEditComponent_nb_card_2_Template(rf, ctx) {
        if (rf & 1) {
          var _r27 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "nb-card");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "nb-card-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "nb-accordion", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](4, "nb-accordion-item", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "nb-accordion-item-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](7, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](8, "Registration Information");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](9, "span", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](10, "Informasi Registrasi");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](11, "nb-accordion-item-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](12, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](13, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](14, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](15, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](16, " Form Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](17, "span", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](18, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](19, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](20, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](21, " Nomor Formulir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](22, "input", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](23, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](24, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](25, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](26, " School Destination ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](27, "span", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](28, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](29, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](30, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](31, " Sekolah Tujuan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](32, "input", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](33, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](34, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](35, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](36, " School Location ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](37, "span", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](38, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](39, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](40, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](41, " Lokasi Sekolah ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](42, "input", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](43, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](44, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](45, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](46, " School Level ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](47, "span", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](48, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](49, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](50, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](51, " Jenjang Sekolah ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](52, "input", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](53, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](54, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](55, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](56, " Enrollment Status ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](57, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](58, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](59, " Status Pendaftaran ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](60, "ng-select", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](61, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](62, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](63, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](64, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](65, " Origin School ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](66, "span", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](67, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](68, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](69, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](70, " Sekolah Asal ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](71, "input", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](72, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](73, "nb-accordion-item", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](74, "nb-accordion-item-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](75, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](76, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](77, "Student Personal Information");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](78, "span", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](79, "Informasi Pribadi Siswa");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](80, "nb-accordion-item-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](81, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](82, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](83, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](84, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](85, " Email Address ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](86, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](87, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](88, " Alamat Email ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](89, "input", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](90, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](91, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](92, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](93, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](94, " Student Full Name ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](95, "span", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](96, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](97, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](98, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](99, " Nama Lengkap Siswa ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](100, "input", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](101, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](102, InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_102_Template, 2, 1, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](103, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](104, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](105, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](106, " Gender ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](107, "span", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](108, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](109, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](110, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](111, " Jenis Kelamin ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](112, "ng-select", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](113, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](114, InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_114_Template, 2, 1, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](115, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](116, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](117, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](118, " Place of Birth ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](119, "span", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](120, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](121, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](122, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](123, " Tempat Lahir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](124, "input", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](125, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](126, InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_126_Template, 2, 1, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](127, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](128, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](129, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](130, " Date of Birth ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](131, "span", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](132, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](133, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](134, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](135, " Tanggal Lahir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](136, "input", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("keydown", function InformationV2ProfileStudentEditComponent_nb_card_2_Template_input_keydown_136_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](137, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](138, "nb-datepicker", 25, 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](140, InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_140_Template, 2, 1, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](141, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](142, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](143, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](144, " BIRTH DATE CERTIFICATION NUMBER ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](145, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](146, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](147, " NOMOR REGISTRASI AKTA LAHIR ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](148, "input", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](149, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](150, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](151, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](152, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](153, " Religion ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](154, "span", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](155, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](156, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](157, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](158, " Agama ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](159, "skr-select-religion", 28);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("religionChanged", function InformationV2ProfileStudentEditComponent_nb_card_2_Template_skr_select_religion_religionChanged_159_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r27);

            var ctx_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

            return ctx_r26.onChangeReligion($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](160, InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_160_Template, 2, 1, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](161, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](162, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](163, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](164, " Nationality ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](165, "span", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](166, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](167, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](168, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](169, " Kebangsaan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](170, "skr-select-nationality", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("nationalityChanged", function InformationV2ProfileStudentEditComponent_nb_card_2_Template_skr_select_nationality_nationalityChanged_170_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r27);

            var ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

            return ctx_r28.onChangeNationality($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](171, InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_171_Template, 2, 1, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](172, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](173, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](174, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](175, " Nationality ID ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](176, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](177, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](178, " Nomor Induk Kependudukan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](179, "input", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](180, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](181, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](182, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](183, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](184, " Passport Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](185, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](186, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](187, " Nomor Paspor ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](188, "input", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](189, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](190, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](191, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](192, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](193, " Expiry Date ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](194, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](195, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](196, " Tanggal Berakhir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](197, "input", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("keydown", function InformationV2ProfileStudentEditComponent_nb_card_2_Template_input_keydown_197_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](198, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](199, "nb-datepicker", 25, 33);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](201, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](202, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](203, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](204, " Kitas Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](205, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](206, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](207, " Nomor Kitas ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](208, "input", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](209, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](210, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](211, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](212, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](213, " Expiry Date ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](214, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](215, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](216, " Tanggal Berakhir ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](217, "input", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("keydown", function InformationV2ProfileStudentEditComponent_nb_card_2_Template_input_keydown_217_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](218, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](219, "nb-datepicker", 25, 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](221, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](222, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](223, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](224, " Living with ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](225, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](226, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](227, " Tinggal bersama dengan ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](228, "ng-select", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](229, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](230, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](231, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](232, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](233, " Child Status ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](234, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](235, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](236, " Status Anak ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](237, "ng-select", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](238, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](239, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](240, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](241, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](242, " Child Order ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](243, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](244, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](245, " Anak Ke ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](246, "input", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](247, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](248, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](249, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](250, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](251, " FROM NUMBER OF CHILD ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](252, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](253, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](254, " JUMLAH BERSAUDARA ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](255, "input", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](256, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](257, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](258, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](259, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](260, " TRANSPORT TO SCHOOL ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](261, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](262, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](263, " TRANSPORT KE SEKOLAH ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](264, "ng-select", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("change", function InformationV2ProfileStudentEditComponent_nb_card_2_Template_ng_select_change_264_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r27);

            var ctx_r31 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

            return ctx_r31.onChangeTransportToSchool($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](265, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](266, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](267, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](268, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](269, " DISTANCE TO SCHOOL ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](270, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](271, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](272, " JARAK KE SEKOLAH ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](273, "div", 42);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](274, "input", 43);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](275, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](276, "span", 44);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](277);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](278, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](279, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](280, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](281, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](282, " ESTIMATED TIME TO SCHOOL ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](283, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](284, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](285, " PERKIRAAN WAKTU KE SEKOLAH ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](286, "div", 42);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](287, "input", 45);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](288, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](289, "span", 44);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](290);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](291, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](292, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](293, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](294, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](295, " Special Conditions ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](296, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](297, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](298, " Berkebutuhan Khusus ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](299, "ng-select", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](300, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](301, "nb-accordion-item");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](302, "nb-accordion-item-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](303, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](304, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](305, "Student Financial Assistance");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](306, "span", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](307, "Bantuan Keuangan Siswa");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](308, "nb-accordion-item-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](309, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](310, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](311, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](312, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](313, " KKS (KARTU KELUARGA SEJAHTERA) NUMBER ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](314, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](315, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](316, " NOMOR KKS (KARTU KELUARGA SEJAHTERA) ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](317, "input", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](318, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](319, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](320, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](321, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](322, " KPS (KARTU PERLINDUNGAN SOSIAL) / PKH (PROGRAM KELUARGA HARAPAN) RECEIVER ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](323, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](324, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](325, " PENERIMA KPS (KARTU PERLINDUNGAN SOSIAL) / PKH (PROGRAM KELUARGA HARAPAN) ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](326, "ng-select", 48);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("change", function InformationV2ProfileStudentEditComponent_nb_card_2_Template_ng_select_change_326_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r27);

            var ctx_r32 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

            return ctx_r32.onChangeKpsPkhReceiver(ctx_r32.studentForm.get("kps_pkh_receiver").value);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](327, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](328, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](329, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](330, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](331, " KPS (KARTU PERLINDUNGAN SOSIAL) / PKH (PROGRAM KELUARGA HARAPAN) NUMBER ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](332, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](333, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](334, " NOMOR KPS (KARTU PERLINDUNGAN SOSIAL) / PKH (PROGRAM KELUARGA HARAPAN) ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](335, "input", 49);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](336, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](337, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](338, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](339, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](340, " KIP (KARTU INDONESIA PINTAR) RECEIVER ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](341, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](342, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](343, " PENERIMA KIP (KARTU INDONESIA PINTAR) ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](344, "ng-select", 50);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("change", function InformationV2ProfileStudentEditComponent_nb_card_2_Template_ng_select_change_344_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r27);

            var ctx_r33 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

            return ctx_r33.onChangeKipReceiver(ctx_r33.studentForm.get("kip_receiver").value);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](345, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](346, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](347, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](348, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](349, " KIP (KARTU INDONESIA PINTAR) NUMBER ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](350, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](351, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](352, " NOMOR KIP (KARTU INDONESIA PINTAR) ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](353, "input", 51);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](354, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](355, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](356, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](357, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](358, " KIP (KARTU INDONESIA PINTAR) HOLDER NAME ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](359, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](360, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](361, " NOMOR KIP (KARTU INDONESIA PINTAR) ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](362, "input", 52);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](363, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](364, "nb-accordion-item");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](365, "nb-accordion-item-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](366, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](367, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](368, "Student Contact Information");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](369, "span", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](370, "Informasi Kontak Siswa");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](371, "nb-accordion-item-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](372, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](373, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](374, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](375, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](376, " Phone Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](377, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](378, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](379, " Nomor Telepon ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](380, "input", 53);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](381, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](382, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](383, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](384, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](385, " Cellular Number ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](386, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](387, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](388, " Nomor Handphone ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](389, "input", 54);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](390, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](391, "nb-accordion-item");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](392, "nb-accordion-item-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](393, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](394, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](395, "Student Address Information");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](396, "span", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](397, "Informasi Alamat Siswa");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](398, "nb-accordion-item-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](399, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](400, "div", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](401, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](402, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](403, " Full Address ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](404, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](405, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](406, " Alamat Lengkap ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](407, "textarea", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](408, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](409, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](410, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](411, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](412, " NEIGHBOURHOOD NUMBER ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](413, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](414, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](415, " NOMOR RUKUN TETANGGA ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](416, "input", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](417, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](418, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](419, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](420, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](421, " HAMLET NUMBER ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](422, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](423, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](424, " NO RUKUN WARGA ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](425, "input", 58);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](426, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](427, InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_427_Template, 33, 14, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](428, InformationV2ProfileStudentEditComponent_nb_card_2_ng_container_428_Template, 19, 6, "ng-container", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](429, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](430, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](431, "label", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](432, " Postal Code ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](433, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](434, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](435, " Kode Pos ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](436, "input", 59);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](437, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](438, "hr");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](439, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](440, "div", 60);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](441, "button", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("confirm", function InformationV2ProfileStudentEditComponent_nb_card_2_Template_button_confirm_441_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r27);

            var ctx_r34 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

            return ctx_r34.onCancel();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](442, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](443, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](444, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](445, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](446);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](447, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](448, "button", 62);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("confirm", function InformationV2ProfileStudentEditComponent_nb_card_2_Template_button_confirm_448_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r27);

            var ctx_r35 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

            return ctx_r35.onSubmit();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](449, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](450, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](451, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](452, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](453);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](454, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵreference"](139);

          var _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵreference"](200);

          var _r11 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵreference"](220);

          var ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("formGroup", ctx_r2.studentForm);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](58);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("items", ctx_r2.enrollmentStatus)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](61, 64, "other.menu_admission.information.profile.select_enrollment_status"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](72, 66, "other.menu_admission.information.profile.input_origin_school"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](18);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](90, 68, "other.menu_admission.information.profile.input_email_address"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](101, 70, "other.menu_admission.information.profile.input_student_full_name"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r2.studentForm.controls["candidate_name"].touched && ctx_r2.studentForm.controls["candidate_name"].invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("items", ctx_r2.genders)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](113, 72, "other.menu_admission.information.profile.select_gender"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r2.studentForm.controls["gender"].touched && ctx_r2.studentForm.controls["gender"].invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](125, 74, "other.menu_admission.information.profile.input_place_of_birth"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r2.studentForm.controls["place_of_birth"].touched && ctx_r2.studentForm.controls["place_of_birth"].invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("nbDatepicker", _r6)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](137, 76, "other.menu_admission.information.profile.input_date_of_birth"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r2.studentForm.controls["date_of_birth"].touched && ctx_r2.studentForm.controls["date_of_birth"].invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](149, 78, "other.menu_admission.information.profile.input_birth_certificate_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("religion_id", ctx_r2.studentForm.controls["religion_id"].value);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r2.studentForm.controls["religion_id"].touched && ctx_r2.studentForm.controls["religion_id"].invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("nationality_id", ctx_r2.studentForm.controls["nationality_id"].value);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r2.studentForm.controls["nationality_id"].touched && ctx_r2.studentForm.controls["nationality_id"].invalid);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](180, 80, "other.menu_admission.information.profile.input_nationality_id"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](189, 82, "other.menu_admission.information.profile.input_passport_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("nbDatepicker", _r10)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](198, 84, "other.menu_admission.information.profile.input_expiry_date"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](209, 86, "other.menu_admission.information.profile.input_kitas_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("nbDatepicker", _r11)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](218, 88, "other.menu_admission.information.profile.input_expiry_date"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("items", ctx_r2.livingWiths)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](229, 90, "other.menu_admission.information.profile.select_living_with"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("items", ctx_r2.childStatus)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](238, 92, "other.menu_admission.information.profile.input_child_status"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](247, 94, "other.menu_admission.information.profile.input_child_order"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](256, 96, "other.menu_admission.information.profile.input_number_of_child"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("items", ctx_r2.transports)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](265, 98, "other.menu_admission.information.profile.select_transport_to_school"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](275, 100, "other.menu_admission.information.profile.input_distance_to_school"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](278, 102, "other.menu_admission.information.profile.meter"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](288, 104, "other.menu_admission.information.profile.input_estimated_time_to_school"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](291, 106, "other.menu_admission.information.profile.minutes"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("items", ctx_r2.conditions)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](300, 108, "other.menu_admission.information.profile.select_special_conditions"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](18);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](318, 110, "other.menu_admission.information.profile.input_kks_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("items", ctx_r2.receivers)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](327, 112, "other.menu_admission.information.profile.select_kps_pkh_receiver"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](336, 114, "other.menu_admission.information.profile.input_kps_pkh_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("items", ctx_r2.receivers)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](345, 116, "other.menu_admission.information.profile.select_kip_receiver"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](354, 118, "other.menu_admission.information.profile.input_kip_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](363, 120, "other.menu_admission.information.profile.input_kip_holder_name"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](18);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](381, 122, "other.menu_admission.information.profile.input_phone_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](390, 124, "other.menu_admission.information.profile.input_cellular_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](18);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](408, 126, "other.menu_admission.information.profile.input_full_address"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](417, 128, "other.menu_admission.information.profile.input_neighbourhood_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](426, 130, "other.menu_admission.information.profile.input_hamlet_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", +ctx_r2.studentForm.controls["nationality_id"].value === 109);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", +ctx_r2.studentForm.controls["nationality_id"].value !== 109);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](437, 132, "other.menu_admission.information.profile.input_postal_code"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("disabled", ctx_r2.loading.save)("swal", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpureFunction4"](154, _c0, _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](442, 134, "main.cancel").concat("?"), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](443, 136, "other.menu_admission.batch.add.your_change_will_not_be_saved"), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](444, 138, "other.menu_admission.batch.add.yes"), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](445, 140, "main.no")));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](447, 142, "main.cancel"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("disabled", ctx_r2.studentForm.invalid || ctx_r2.loading.save)("nbSpinner", ctx_r2.loading.save)("swal", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpureFunction4"](159, _c0, _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](449, 144, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](450, 146, "other.menu_admission.batch.edit.submit_update_profile_confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](451, 148, "OK"), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](452, 150, "main.no")));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](454, 152, "main.save"), " ");
        }
      } // import {FileService} from '../../../../../../@core/api/file.service';


      var _InformationV2ProfileStudentEditComponent = /*#__PURE__*/function () {
        function _InformationV2ProfileStudentEditComponent(router, route, admissionService, toastr, ref) {
          _classCallCheck(this, _InformationV2ProfileStudentEditComponent);

          this.router = router;
          this.route = route;
          this.admissionService = admissionService;
          this.toastr = toastr;
          this.ref = ref;
          this.error = null;
          this.candidate_id = null;
          this.loading = {
            profile: false,
            save: false,
            upload: false
          };
          this.subscription = {
            profile: null,
            save: null
          };
          this.enrollmentStatus = [{
            enrollment_status: 'Normal'
          }, {
            enrollment_status: 'Transfer'
          }];
          this.genders = [{
            label: 'Male',
            value: 'M'
          }, {
            label: 'Female',
            value: 'F'
          }];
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
          this.conditions = [{
            condition: 'No'
          }, {
            condition: 'Indigo'
          }, {
            condition: 'Hyperactive'
          }];
          this.receivers = [{
            receiver: 'Yes'
          }, {
            receiver: 'No'
          }];
          this.student = {};
          this.discountProofExist = false;
          this.deletedExistingFile = null;
          this.maximumFileSize = 5000000;
          this.allowedFileTypes = _toConsumableArray(_core_data_file__WEBPACK_IMPORTED_MODULE_1__.pureImageFileTypes);
          this.files = null;
          this.heading = null;
          this.tempFileStorage = null;
        }

        return _createClass(_InformationV2ProfileStudentEditComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.getParams();
            this.initStudentForm();
          }
        }, {
          key: "getParams",
          value: function getParams() {
            var _this15 = this;

            this.route.params.subscribe(function (params) {
              var candidateId = +params.candidate_id;
              candidateId ? _this15.getCandidateDetailById(candidateId) : _this15.getCandidateDetailByUuid();
            });
          }
        }, {
          key: "getCandidateDetailById",
          value: function getCandidateDetailById(candidateId) {
            var _this16 = this;

            if (this.subscription.profile) {
              this.subscription.profile.unsubscribe();
            }

            this.loading.profile = true;
            this.subscription.profile = this.admissionService.candidateDetail(candidateId).subscribe(function (res) {
              if (res.status) {
                _this16.student = res.data.candidate;

                _this16.patchValue();
              } else {
                _this16.error = res.message;

                _this16.toastr.danger(_this16.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this16.loading.profile = false;

              _this16.ref.detectChanges();
            }, function (err) {
              _this16.error = _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error;

              _this16.toastr.danger(_this16.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this16.loading.profile = false;

              _this16.ref.detectChanges();
            });
          }
        }, {
          key: "getCandidateDetailByUuid",
          value: function getCandidateDetailByUuid() {
            var _this17 = this;

            if (this.subscription.profile) {
              this.subscription.profile.unsubscribe();
            }

            this.loading.profile = true;
            this.subscription.profile = this.admissionService.candidateMe().subscribe(function (res) {
              if (res.status) {
                _this17.student = res.data.candidate;

                _this17.patchValue();
              } else {
                _this17.error = res.message;

                _this17.toastr.danger(_this17.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this17.loading.profile = false;

              _this17.ref.detectChanges();
            }, function (err) {
              _this17.error = _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error;

              _this17.toastr.danger(_this17.error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this17.loading.profile = false;

              _this17.ref.detectChanges();
            });
          }
        }, {
          key: "initStudentForm",
          value: function initStudentForm() {
            this.studentForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormGroup({
              form_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl({
                value: null,
                disabled: true
              }, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required),
              enroll_school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required),
              school_level_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl({
                value: null,
                disabled: true
              }, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required),
              enroll_school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required),
              school_location_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl({
                value: null,
                disabled: true
              }, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required),
              school_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl({
                value: null,
                disabled: true
              }),
              enrollment_status: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              origin_school: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required),
              email: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              candidate_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required),
              gender: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required),
              place_of_birth: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required),
              date_of_birth: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required),
              birth_certificate_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              religion_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required),
              nationality_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required),
              identification_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              passport_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              passport_expiry_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              kitas_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              kitas_expiry_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              living_with: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              child_status: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              child_order: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              number_of_child: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              transport_to_school: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              distance_to_school: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl({
                value: null,
                disabled: true
              }),
              estimated_time_to_school: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl({
                value: null,
                disabled: true
              }),
              special_conditions: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              kks_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              kps_pkh_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              kps_pkh_receiver: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              kip_receiver: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              kip_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              kip_holder_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              phone_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              cellular_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              address: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              neighbourhood_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              hamlet_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              province_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              regency_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              subdistrict_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              village_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              urban_village: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              sub_district: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              postal_code: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              discount_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl([]),
              discount_proof: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              deleted_files: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              village_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              subdistrict_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              candidate_sibling_group: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null)
            });
          }
        }, {
          key: "patchValue",
          value: function patchValue() {
            this.studentForm.patchValue({
              school_name: this.student.school_name,
              kks_number: this.student.kks_number,
              kps_pkh_receiver: this.student.kps_pkh_receiver ? 'Yes' : this.student.kps_pkh_receiver === null ? null : 'No',
              kps_pkh_number: this.student.kps_pkh_number,
              kip_receiver: this.student.kip_receiver ? 'Yes' : this.student.kip_receiver === null ? null : 'No',
              kip_number: this.student.kip_number,
              kip_holder_name: this.student.kip_holder_name,
              form_number: this.student.form_number,
              school_destination_name: this.student.school_destination_name,
              enroll_school_level_id: this.student.enroll_school_level_id,
              school_level_name: this.student.school_level_name,
              enroll_school_location_id: this.student.enroll_school_location_id,
              school_location_name: this.student.school_location_name,
              enrollment_status: this.student.enrollment_status,
              origin_school: this.student.origin_school,
              email: this.student.email,
              candidate_name: this.student.candidate_name,
              gender: this.student.gender === 'MALE' ? 'M' : this.student.gender === 'FEMALE' ? 'F' : null,
              place_of_birth: this.student.place_of_birth,
              date_of_birth: this.student.date_of_birth && !isNaN(new Date(this.student.date_of_birth).getTime()) ? new Date(this.student.date_of_birth) : null,
              child_order: this.student.child_order,
              child_status: this.student.child_status,
              number_of_child: this.student.number_of_child,
              religion_id: this.student.religion_id,
              identification_number: this.student.identification_number,
              nationality_id: this.student.nationality_id,
              living_with: this.student.living_with,
              urban_village: this.student.urban_village,
              hamlet_number: this.student.hamlet_number,
              neighbourhood_number: this.student.neighbourhood_number,
              transport_to_school: this.student.transport_to_school,
              estimated_time_to_school: this.student.estimated_time_to_school,
              distance_to_school: this.student.distance_to_school,
              cellular_number: this.student.cellular_number,
              phone_number: this.student.phone_number,
              address: this.student.address,
              passport_expiry_date: this.student.passport_expiry_date && !isNaN(new Date(this.student.passport_expiry_date).getTime()) ? new Date(this.student.passport_expiry_date) : null,
              passport_number: this.student.passport_number,
              kitas_expiry_date: this.student.kitas_expiry_date && !isNaN(new Date(this.student.kitas_expiry_date).getTime()) ? new Date(this.student.kitas_expiry_date) : null,
              kitas_number: this.student.kitas_number,
              birth_certificate_number: this.student.birth_certificate_number,
              sub_district: this.student.sub_district,
              postal_code: this.student.postal_code,
              special_conditions: this.student.special_conditions,
              candidate_sibling_group: this.student.candidate_sibling_group,
              discount_id: this.student.discount_id,
              discount_proof: this.student.discount_proof
            });

            if (this.student.discount_proof.discount_proof) {
              this.discountProofExist = true;
            }

            this.studentForm.controls['email'].markAsTouched();
            this.studentForm.controls['religion_id'].markAsTouched();
            this.studentForm.controls['nationality_id'].markAsTouched();

            if (this.student.transport_to_school) {
              this.studentForm.controls['distance_to_school'].enable();
              this.studentForm.controls['estimated_time_to_school'].enable();
            } else {
              this.studentForm.controls['distance_to_school'].disable();
              this.studentForm.controls['estimated_time_to_school'].disable();
            }

            this.onChangeKpsPkhReceiver(this.studentForm.get('kps_pkh_receiver').value);
            this.onChangeKipReceiver(this.studentForm.get('kip_receiver').value);
          }
        }, {
          key: "onCancel",
          value: function onCancel() {
            this.router.navigate(['../../profile'], {
              relativeTo: this.route
            });
          }
        }, {
          key: "onSubmit",
          value: function onSubmit() {
            return (0, tslib__WEBPACK_IMPORTED_MODULE_12__.__awaiter)(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
              var _this18 = this;

              return _regeneratorRuntime().wrap(function _callee$(_context) {
                while (1) switch (_context.prev = _context.next) {
                  case 0:
                    this.loading.upload = true; // if (this.studentForm.get('discount_proof').value && !this.discountProofExist) {
                    //   this.tempFileStorage = this.studentForm.get('discount_proof').value;
                    //   const temp = [];
                    //   temp.push(this.studentForm.get('discount_proof').value);
                    //   const s3path = await loopingCompressImage(temp, this.fileService, this.toastr, this.heading, 'discount-proof');
                    //   this.studentForm.get('discount_proof').setValue(s3path[0].image_path);
                    // }

                    this.loading.upload = false;

                    if (this.subscription.save) {
                      this.subscription.save.unsubscribe();
                    }

                    this.loading.save = true;
                    this.subscription.save = this.admissionService.candidateUpdate(this.student.candidate_id, this.studentForm.value).subscribe(function (res) {
                      if (res.status) {
                        _this18.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.data_updated, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);

                        _this18.onCancel();
                      } else {
                        // if (this.tempFileStorage) {
                        //   this.studentForm.get('discount_proof').setValue(this.tempFileStorage);
                        // }
                        _this18.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                      }

                      _this18.loading.save = false;

                      _this18.ref.detectChanges();
                    }, function (err) {
                      _this18.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

                      _this18.loading.save = false;

                      _this18.ref.detectChanges();
                    });

                  case 5:
                  case "end":
                    return _context.stop();
                }
              }, _callee, this);
            }));
          }
        }, {
          key: "onChangeTransportToSchool",
          value: function onChangeTransportToSchool(item) {
            if (item) {
              this.studentForm.controls['distance_to_school'].enable();
              this.studentForm.controls['estimated_time_to_school'].enable();
            } else {
              this.studentForm.controls['distance_to_school'].disable();
              this.studentForm.controls['estimated_time_to_school'].disable();
            }
          }
        }, {
          key: "onChangeReligion",
          value: function onChangeReligion(item) {
            this.studentForm.controls['religion_id'].setValue(item ? item.religion_id : null);
          }
        }, {
          key: "onChangeNationality",
          value: function onChangeNationality(item) {
            this.studentForm.controls['nationality_id'].setValue(item ? item.nationality_id : null);
          }
        }, {
          key: "onChangeProvince",
          value: function onChangeProvince(item) {
            this.studentForm.controls['province_id'].setValue(item ? +item.province_id : null);
            this.studentForm.controls['regency_id'].setValue(null);
            this.studentForm.controls['subdistrict_id'].setValue(null);
            this.studentForm.controls['sub_district'].setValue(null);
            this.studentForm.controls['village_id'].setValue(null);
            this.studentForm.controls['urban_village'].setValue(null);
          }
        }, {
          key: "onChangeRegency",
          value: function onChangeRegency(item) {
            this.studentForm.controls['regency_id'].setValue(item ? +item.regency_id : null);
            this.studentForm.controls['subdistrict_id'].setValue(null);
            this.studentForm.controls['sub_district'].setValue(null);
            this.studentForm.controls['village_id'].setValue(null);
            this.studentForm.controls['urban_village'].setValue(null);
          }
        }, {
          key: "onChangeSubdistrict",
          value: function onChangeSubdistrict(item) {
            this.studentForm.controls['subdistrict_id'].setValue(item ? +item.subdistrict_id : null);
            this.studentForm.controls['sub_district'].setValue(item ? item.subdistrict_name : null);
            this.studentForm.controls['village_id'].setValue(null);
            this.studentForm.controls['urban_village'].setValue(null);
          }
        }, {
          key: "onChangeVillage",
          value: function onChangeVillage(item) {
            this.studentForm.controls['village_id'].setValue(item ? +item.village_id : null);
            this.studentForm.controls['urban_village'].setValue(item ? item.village_name : null);
          }
        }, {
          key: "onChangeKpsPkhReceiver",
          value: function onChangeKpsPkhReceiver(item) {
            if (item === 'Yes') {
              this.studentForm.get('kps_pkh_number').enable();
            } else {
              this.studentForm.get('kps_pkh_number').disable();
            }
          }
        }, {
          key: "onChangeKipReceiver",
          value: function onChangeKipReceiver(item) {
            if (item === 'Yes') {
              this.studentForm.get('kip_number').enable();
              this.studentForm.get('kip_holder_name').enable();
            } else {
              this.studentForm.get('kip_number').disable();
              this.studentForm.get('kip_holder_name').disable();
            }
          }
        }]);
      }();

      _InformationV2ProfileStudentEditComponent.ɵfac = function InformationV2ProfileStudentEditComponent_Factory(t) {
        return new (t || _InformationV2ProfileStudentEditComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_13__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_13__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_2__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_10__.ChangeDetectorRef));
      };

      _InformationV2ProfileStudentEditComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineComponent"]({
        type: _InformationV2ProfileStudentEditComponent,
        selectors: [["skr-information-profile-student-edit"]],
        decls: 3,
        vars: 3,
        consts: [["status", "danger", 3, "textContent", 4, "ngIf"], [4, "ngIf"], ["status", "danger", 3, "textContent"], [1, "", 3, "show"], [3, "formGroup"], ["multi", ""], ["expanded", ""], [1, "text-uppercase"], [1, "font-italic", "d-block"], [1, "row"], [1, "form-group", "col-md-6"], [1, "label"], [1, "text-danger"], [1, "font-italic"], ["formControlName", "form_number", "fullWidth", "", "nbInput", "", "type", "text"], ["formControlName", "school_name", "fullWidth", "", "nbInput", "", "type", "text"], ["formControlName", "school_location_name", "fullWidth", "", "nbInput", "", "type", "text"], ["formControlName", "school_level_name", "fullWidth", "", "nbInput", "", "type", "text"], ["bindLabel", "enrollment_status", "bindValue", "enrollment_status", "formControlName", "enrollment_status", "id", "input-enrollment-status", 3, "items", "placeholder"], ["formControlName", "origin_school", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formControlName", "email", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formControlName", "candidate_name", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["bindLabel", "label", "bindValue", "value", "formControlName", "gender", "id", "input-student-gender", 3, "items", "placeholder"], ["formControlName", "place_of_birth", "fullWidth", "", "nbInput", "", "size", "small", "type", "text", 3, "placeholder"], ["formControlName", "date_of_birth", "fullWidth", "", "nbInput", "", "size", "small", "type", "text", 3, "nbDatepicker", "placeholder", "keydown"], ["format", "MMM, dd yyyy"], ["datepickerDateBirth", ""], ["formControlName", "birth_certificate_number", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], [3, "religion_id", "religionChanged"], [3, "nationality_id", "nationalityChanged"], ["formControlName", "identification_number", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formControlName", "passport_number", "fullWidth", "", "nbInput", "", "size", "small", "type", "text", 3, "placeholder"], ["fullWidth", "", "nbInput", "", "formControlName", "passport_expiry_date", "size", "small", "type", "text", 3, "nbDatepicker", "placeholder", "keydown"], ["datepickerDatePassportExpired", ""], ["formControlName", "kitas_number", "fullWidth", "", "nbInput", "", "size", "small", "type", "text", 3, "placeholder"], ["fullWidth", "", "nbInput", "", "formControlName", "kitas_expiry_date", "size", "small", "type", "text", 3, "nbDatepicker", "placeholder", "keydown"], ["datepickerDateKitasExpired", ""], ["bindLabel", "living_with", "bindValue", "living_with", "formControlName", "living_with", 3, "items", "placeholder"], ["bindLabel", "child_status", "bindValue", "child_status", "formControlName", "child_status", 3, "items", "placeholder"], ["formControlName", "child_order", "fullWidth", "", "nbInput", "", "size", "small", "type", "number", 3, "placeholder"], ["formControlName", "number_of_child", "fullWidth", "", "nbInput", "", "size", "small", "type", "number", 3, "placeholder"], ["bindLabel", "transport", "bindValue", "transport", "formControlName", "transport_to_school", 3, "items", "placeholder", "change"], [1, "d-flex", "align-items-stretch"], ["formControlName", "distance_to_school", "fullWidth", "", "nbInput", "", "size", "small", "type", "number", 1, "flex-grow-1", "unit-input-no-right-radius", 3, "placeholder"], [1, "unit-label"], ["formControlName", "estimated_time_to_school", "fullWidth", "", "nbInput", "", "size", "small", "type", "number", 1, "flex-grow-1", "unit-input-no-right-radius", 3, "placeholder"], ["bindLabel", "condition", "bindValue", "condition", "formControlName", "special_conditions", 3, "items", "placeholder"], ["formControlName", "kks_number", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["bindLabel", "receiver", "bindValue", "receiver", "formControlName", "kps_pkh_receiver", 3, "items", "placeholder", "change"], ["formControlName", "kps_pkh_number", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["bindLabel", "receiver", "bindValue", "receiver", "formControlName", "kip_receiver", 3, "items", "placeholder", "change"], ["formControlName", "kip_number", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formControlName", "kip_holder_name", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formControlName", "phone_number", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formControlName", "cellular_number", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], [1, "form-group", "col-md-12"], ["formControlName", "address", "fullWidth", "", "nbInput", "", "rows", "3", "type", "text", 3, "placeholder"], ["formControlName", "neighbourhood_number", "fullWidth", "", "nbInput", "", "size", "small", "type", "number", 3, "placeholder"], ["formControlName", "hamlet_number", "fullWidth", "", "nbInput", "", "size", "small", "type", "number", 3, "placeholder"], ["formControlName", "postal_code", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], [1, "col-md-6", "text-right"], ["nbButton", "", "status", "warning", "type", "button", 1, "mr-3", 3, "disabled", "swal", "confirm"], ["nbButton", "", "status", "success", 3, "disabled", "nbSpinner", "swal", "confirm"], ["class", "form-text text-danger text-xs", 4, "ngIf"], [1, "form-text", "text-danger", "text-xs"], [3, "province_id", "usingLocalStorage", "provinceChanged"], [3, "isDisabled", "province_id", "regency_id", "usingLocalStorage", "regencyChanged"], [3, "isDisabled", "regency_id", "subdistrict_id", "usingLocalStorage", "subdistrictChanged"], [3, "isDisabled", "subdistrict_id", "village_id", "usingLocalStorage", "villageChanged"], ["formControlName", "urban_village", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formControlName", "sub_district", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"]],
        template: function InformationV2ProfileStudentEditComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](0, InformationV2ProfileStudentEditComponent_nb_alert_0_Template, 1, 1, "nb-alert", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](1, InformationV2ProfileStudentEditComponent_nb_card_1_Template, 3, 1, "nb-card", 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](2, InformationV2ProfileStudentEditComponent_nb_card_2_Template, 455, 164, "nb-card", 1);
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx.error);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx.loading.profile);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", !ctx.loading.profile);
          }
        },
        directives: [_angular_common__WEBPACK_IMPORTED_MODULE_15__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbAlertComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbCardBodyComponent, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_3__.StatusLoadingComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormGroupDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbAccordionComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbAccordionItemComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbAccordionItemHeaderComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbAccordionItemBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.DefaultValueAccessor, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControlName, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_16__.NgSelectComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbDatepickerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbDatepickerComponent, _theme_components_select_options_religion_religion_component__WEBPACK_IMPORTED_MODULE_4__.ReligionComponent, _theme_components_select_options_nationality_nationality_component__WEBPACK_IMPORTED_MODULE_5__.NationalityComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NumberValueAccessor, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbButtonComponent, _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_17__.SwalDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbSpinnerDirective, _theme_components_select_options_select_province_select_province_component__WEBPACK_IMPORTED_MODULE_6__.SelectProvinceComponent, _theme_components_select_options_select_regency_select_regency_component__WEBPACK_IMPORTED_MODULE_7__.SelectRegencyComponent, _theme_components_select_options_select_subdistrict_select_subdistrict_component__WEBPACK_IMPORTED_MODULE_8__.SelectSubdistrictComponent, _theme_components_select_options_select_village_select_village_component__WEBPACK_IMPORTED_MODULE_9__.SelectVillageComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__.TranslatePipe],
        styles: [".unit-label[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 0.4375rem 1rem;\n  border: 1px solid #e4e9f2;\n  border-left: none;\n  border-radius: 0 0.25rem 0.25rem 0;\n  background-color: #f7f9fc;\n  color: black;\n  white-space: nowrap;\n  height: 100%;\n}\n\n  .unit-input-no-right-radius {\n  border-top-right-radius: 0 !important;\n  border-bottom-right-radius: 0 !important;\n}\n\n  .ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}\n\n  nb-accordion-item-body .item-body {\n  overflow-x: hidden !important;\n}"],
        changeDetection: 0
      });
      /***/
    }
  }]);
})();