(function () {
  function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }

  function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }

  function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }

  function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }

  function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == typeof h && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(typeof e + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }

  function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }

  function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }

  function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }

  function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }

  function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }

  function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }

  function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }

  function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }

  (self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["default-src_app_core_components_alert-introduce-sokrates-next_alert-introduce-sokrates-next_m-26a4b7"], {
    /***/
    64745:
    /*!***********************************************************************************************************!*\
      !*** ./src/app/@core/components/alert-introduce-sokrates-next/alert-introduce-sokrates-next.component.ts ***!
      \***********************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AlertIntroduceSokratesNextComponent": function AlertIntroduceSokratesNextComponent() {
          return (
            /* binding */
            _AlertIntroduceSokratesNextComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);

      function AlertIntroduceSokratesNextComponent_nb_alert_0_Template(rf, ctx) {
        if (rf & 1) {
          var _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "nb-alert", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("close", function AlertIntroduceSokratesNextComponent_nb_alert_0_Template_nb_alert_close_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r2);

            var ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();

            return ctx_r1.closed = true;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "span", 2);

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipe"](5, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "p", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipe"](8, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](10, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "a", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](12);

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipe"](13, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](14, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](15);

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipe"](16, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](17, "a", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](18);

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipe"](19, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate3"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipeBind1"](4, 9, "other.introduce_sokrates_next.introducing"), " - ", ctx_r0.menu, " ", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipeBind1"](5, 11, "other.introduce_sokrates_next.experience"), ". ");

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate3"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipeBind1"](8, 13, "other.introduce_sokrates_next.redesign"), " ", ctx_r0.menu, " ", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipeBind1"](9, 15, "other.introduce_sokrates_next.redesign_1"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipeBind1"](13, 17, "other.introduce_sokrates_next.let_us_know"));

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipeBind1"](16, 19, "other.introduce_sokrates_next.or_you_can"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipeBind1"](19, 21, "other.introduce_sokrates_next.use_old_system"));
        }
      }

      var _AlertIntroduceSokratesNextComponent = /*#__PURE__*/function () {
        function _AlertIntroduceSokratesNextComponent() {
          _classCallCheck(this, _AlertIntroduceSokratesNextComponent);

          this.closed = false;
          this.menu = null;
          this.url = null;
        }

        return _createClass(_AlertIntroduceSokratesNextComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {}
        }]);
      }();

      _AlertIntroduceSokratesNextComponent.ɵfac = function AlertIntroduceSokratesNextComponent_Factory(t) {
        return new (t || _AlertIntroduceSokratesNextComponent)();
      };

      _AlertIntroduceSokratesNextComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
        type: _AlertIntroduceSokratesNextComponent,
        selectors: [["skr-alert-introduce-sokrates-next"]],
        inputs: {
          menu: "menu",
          url: "url"
        },
        decls: 1,
        vars: 1,
        consts: [["status", "info", "closable", "", 3, "close", 4, "ngIf"], ["status", "info", "closable", "", 3, "close"], [1, "font-weight-bold"], [1, "text-white"], ["href", "", 1, "link", "alert-link"]],
        template: function AlertIntroduceSokratesNextComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](0, AlertIntroduceSokratesNextComponent_nb_alert_0_Template, 20, 23, "nb-alert", 0);
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", false);
          }
        },
        directives: [_angular_common__WEBPACK_IMPORTED_MODULE_1__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_2__.NbAlertComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_3__.TranslatePipe],
        styles: [".ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"]
      });
      /***/
    },

    /***/
    96743:
    /*!********************************************************************************************************!*\
      !*** ./src/app/@core/components/alert-introduce-sokrates-next/alert-introduce-sokrates-next.module.ts ***!
      \********************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AlertIntroduceSokratesNextModule": function AlertIntroduceSokratesNextModule() {
          return (
            /* binding */
            _AlertIntroduceSokratesNextModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _alert_introduce_sokrates_next_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./alert-introduce-sokrates-next.component */
      64745);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var _AlertIntroduceSokratesNextModule = /*#__PURE__*/_createClass(function _AlertIntroduceSokratesNextModule() {
        _classCallCheck(this, _AlertIntroduceSokratesNextModule);
      });

      _AlertIntroduceSokratesNextModule.ɵfac = function AlertIntroduceSokratesNextModule_Factory(t) {
        return new (t || _AlertIntroduceSokratesNextModule)();
      };

      _AlertIntroduceSokratesNextModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({
        type: _AlertIntroduceSokratesNextModule
      });
      _AlertIntroduceSokratesNextModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({
        imports: [[_nebular_theme__WEBPACK_IMPORTED_MODULE_2__.NbAlertModule, _angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_4__.TranslateModule]]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](_AlertIntroduceSokratesNextModule, {
          declarations: [_alert_introduce_sokrates_next_component__WEBPACK_IMPORTED_MODULE_0__.AlertIntroduceSokratesNextComponent],
          imports: [_nebular_theme__WEBPACK_IMPORTED_MODULE_2__.NbAlertModule, _angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_4__.TranslateModule],
          exports: [_alert_introduce_sokrates_next_component__WEBPACK_IMPORTED_MODULE_0__.AlertIntroduceSokratesNextComponent]
        });
      })();
      /***/

    },

    /***/
    39545:
    /*!************************************!*\
      !*** ./src/app/@core/data/file.ts ***!
      \************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "FILE_SIZE": function FILE_SIZE() {
          return (
            /* binding */
            _FILE_SIZE
          );
        },

        /* harmony export */
        "VIDEO_SIZE": function VIDEO_SIZE() {
          return (
            /* binding */
            _VIDEO_SIZE
          );
        },

        /* harmony export */
        "validationFileExtension": function validationFileExtension() {
          return (
            /* binding */
            _validationFileExtension
          );
        },

        /* harmony export */
        "popUpFileTooLarge": function popUpFileTooLarge() {
          return (
            /* binding */
            _popUpFileTooLarge
          );
        },

        /* harmony export */
        "popUpFileExtensionInvalid": function popUpFileExtensionInvalid() {
          return (
            /* binding */
            _popUpFileExtensionInvalid
          );
        },

        /* harmony export */
        "validateFiles": function validateFiles() {
          return (
            /* binding */
            _validateFiles
          );
        },

        /* harmony export */
        "uploadFiles": function uploadFiles() {
          return (
            /* binding */
            _uploadFiles
          );
        },

        /* harmony export */
        "uploadFile": function uploadFile() {
          return (
            /* binding */
            _uploadFile
          );
        },

        /* harmony export */
        "compressAndUploadImage": function compressAndUploadImage() {
          return (
            /* binding */
            _compressAndUploadImage
          );
        },

        /* harmony export */
        "loopingCompressImage": function loopingCompressImage() {
          return (
            /* binding */
            _loopingCompressImage
          );
        },

        /* harmony export */
        "pureImageFileTypes": function pureImageFileTypes() {
          return (
            /* binding */
            _pureImageFileTypes
          );
        },

        /* harmony export */
        "pureImageFileExtensions": function pureImageFileExtensions() {
          return (
            /* binding */
            _pureImageFileExtensions
          );
        },

        /* harmony export */
        "imageFileTypes": function imageFileTypes() {
          return (
            /* binding */
            _imageFileTypes
          );
        },

        /* harmony export */
        "imageFileExtensions": function imageFileExtensions() {
          return (
            /* binding */
            _imageFileExtensions
          );
        },

        /* harmony export */
        "videoFileTypes": function videoFileTypes() {
          return (
            /* binding */
            _videoFileTypes
          );
        },

        /* harmony export */
        "videoFileExtensions": function videoFileExtensions() {
          return (
            /* binding */
            _videoFileExtensions
          );
        },

        /* harmony export */
        "audioFileTypes": function audioFileTypes() {
          return (
            /* binding */
            _audioFileTypes
          );
        },

        /* harmony export */
        "audioFileExtensions": function audioFileExtensions() {
          return (
            /* binding */
            _audioFileExtensions
          );
        },

        /* harmony export */
        "pdfFileTypes": function pdfFileTypes() {
          return (
            /* binding */
            _pdfFileTypes
          );
        },

        /* harmony export */
        "pdfFileExtensions": function pdfFileExtensions() {
          return (
            /* binding */
            _pdfFileExtensions
          );
        },

        /* harmony export */
        "officeFileTypes": function officeFileTypes() {
          return (
            /* binding */
            _officeFileTypes
          );
        },

        /* harmony export */
        "officeFileExtensions": function officeFileExtensions() {
          return (
            /* binding */
            _officeFileExtensions
          );
        },

        /* harmony export */
        "textFileTypes": function textFileTypes() {
          return (
            /* binding */
            _textFileTypes
          );
        },

        /* harmony export */
        "textFileExtensions": function textFileExtensions() {
          return (
            /* binding */
            _textFileExtensions
          );
        },

        /* harmony export */
        "compressedFileTypes": function compressedFileTypes() {
          return (
            /* binding */
            _compressedFileTypes
          );
        },

        /* harmony export */
        "compressedFileExtensions": function compressedFileExtensions() {
          return (
            /* binding */
            _compressedFileExtensions
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! tslib */
      65353);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! sweetalert2 */
      3420);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_0__);

      var _FILE_SIZE = 10485760;
      var _VIDEO_SIZE = 104857600;
      /**
       *
       * @param file
       * @param typesAllowed
       */

      var _validationFileExtension = function _validationFileExtension(file, typesAllowed) {
        return (0, tslib__WEBPACK_IMPORTED_MODULE_1__.__awaiter)(void 0, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
          return _regeneratorRuntime().wrap(function _callee$(_context) {
            while (1) switch (_context.prev = _context.next) {
              case 0:
                return _context.abrupt("return", new Promise(function (resolve) {
                  var isFileWrong = null;
                  var fileName = file.name;
                  var filetype = file.type;
                  var types = [];
                  var match = true;
                  var fileReader = new FileReader();

                  fileReader.onloadend = function (e) {
                    // @ts-ignore
                    var arr = new Uint8Array(e.target.result).subarray(0, 4);
                    var header = '';

                    for (var i = 0; i < arr.length; i++) {
                      header += arr[i].toString(16);
                    }

                    switch (header) {
                      case '89504e47':
                        types = ['image/png'];
                        break;

                      case '47494638':
                        types = ['image/gif'];
                        break;

                      case 'ffd8ffe0':
                      case 'ffd8ffe1':
                      case 'ffd8ffe2':
                        types = ['image/jpeg'];
                        break;

                      case '00018':
                        types = ['video/mp4'];
                        break;

                      case '52494646':
                        types = ['video/avi'];
                        break;

                      case '00014':
                        types = ['video/quicktime'];
                        break;

                      case '1a45dfa3':
                        types = ['video/x-matroska'];
                        break;

                      case '001ba':
                        types = ['video/mpeg'];
                        break;

                      case 'fffb824':
                      case '4944334':
                        types = ['audio/mpeg'];
                        break;

                      case '0001c':
                        types = ['audio/x-m4a'];
                        break;

                      case '52494646':
                        types = ['audio/wav'];
                        break;

                      case 'fff15080':
                        types = ['audio/vnd.dlna.adts'];
                        break;

                      case '25504446':
                        types = ['application/pdf'];
                        break;

                      case '504b34':
                        types = ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/msword', 'application/vnd.openxmlformats-officedocument.presentationml.presentation'];
                        break;

                      case '44617461':
                      case '6f6e4164':
                      case '54756761':
                      case '68747470':
                        types = ['text/plain'];
                        break;

                      case '504b34':
                        types = ['application/x-zip-compressed'];
                        break;
                    }

                    if (file.type !== 'text/plain') {
                      match = false;

                      for (var _i = 0, _types = types; _i < _types.length; _i++) {
                        var type = _types[_i];

                        if (file.type === type) {
                          match = true;
                          break;
                        }
                      }
                    } else {
                      match = true;
                    }

                    if (!match) {
                      isFileWrong = true;
                    } else {
                      isFileWrong = true;

                      var _iterator = _createForOfIteratorHelper(typesAllowed),
                          _step;

                      try {
                        for (_iterator.s(); !(_step = _iterator.n()).done;) {
                          var typeAllowed = _step.value;

                          if (filetype === typeAllowed) {
                            isFileWrong = false;
                            break;
                          }
                        }
                      } catch (err) {
                        _iterator.e(err);
                      } finally {
                        _iterator.f();
                      }
                    }

                    if (isFileWrong) {
                      _popUpFileExtensionInvalid();
                    }

                    resolve(isFileWrong);
                  };

                  fileReader.readAsArrayBuffer(file);
                }));

              case 1:
              case "end":
                return _context.stop();
            }
          }, _callee);
        }));
      };

      var _popUpFileTooLarge = function _popUpFileTooLarge() {
        sweetalert2__WEBPACK_IMPORTED_MODULE_0___default().fire({
          icon: 'error',
          title: "FILE TOO LARGE",
          html: "FILE IS BIGGER THAN ALLOWED",
          showConfirmButton: false,
          showCancelButton: false
        });
      };

      var _popUpFileExtensionInvalid = function _popUpFileExtensionInvalid() {
        sweetalert2__WEBPACK_IMPORTED_MODULE_0___default().fire({
          icon: 'error',
          title: "FILE INVALID",
          html: "FILE IS NOT ALLOWED/INVALID",
          showConfirmButton: false,
          showCancelButton: false
        });
      };

      var _validateFiles = function _validateFiles(files, allowedFileTypes) {
        var fileSize = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : _FILE_SIZE;
        var videoSize = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : _VIDEO_SIZE;
        return (0, tslib__WEBPACK_IMPORTED_MODULE_1__.__awaiter)(void 0, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee2() {
          var _iterator2, _step2, file, size, isFileTypeWrong;

          return _regeneratorRuntime().wrap(function _callee2$(_context2) {
            while (1) switch (_context2.prev = _context2.next) {
              case 0:
                _iterator2 = _createForOfIteratorHelper(files);
                _context2.prev = 1;

                _iterator2.s();

              case 3:
                if ((_step2 = _iterator2.n()).done) {
                  _context2.next = 22;
                  break;
                }

                file = _step2.value;
                // Validate File Size
                size = file.size;

                if (!file.type.includes('video')) {
                  _context2.next = 12;
                  break;
                }

                if (!(size > videoSize)) {
                  _context2.next = 10;
                  break;
                }

                _popUpFileTooLarge();

                return _context2.abrupt("return", false);

              case 10:
                _context2.next = 15;
                break;

              case 12:
                if (!(size > fileSize)) {
                  _context2.next = 15;
                  break;
                }

                _popUpFileTooLarge();

                return _context2.abrupt("return", false);

              case 15:
                _context2.next = 17;
                return _validationFileExtension(file, allowedFileTypes);

              case 17:
                isFileTypeWrong = _context2.sent;

                if (!isFileTypeWrong) {
                  _context2.next = 20;
                  break;
                }

                return _context2.abrupt("return", false);

              case 20:
                _context2.next = 3;
                break;

              case 22:
                _context2.next = 27;
                break;

              case 24:
                _context2.prev = 24;
                _context2.t0 = _context2["catch"](1);

                _iterator2.e(_context2.t0);

              case 27:
                _context2.prev = 27;

                _iterator2.f();

                return _context2.finish(27);

              case 30:
                return _context2.abrupt("return", true);

              case 31:
              case "end":
                return _context2.stop();
            }
          }, _callee2, null, [[1, 24, 27, 30]]);
        }));
      };

      var _uploadFiles = function _uploadFiles(files, path, fileService, uploadService) {
        var showLoadingPopUp = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : true;
        return (0, tslib__WEBPACK_IMPORTED_MODULE_1__.__awaiter)(void 0, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee3() {
          var uploadedFiles, _iterator3, _step3, file, res, uploadedFile;

          return _regeneratorRuntime().wrap(function _callee3$(_context3) {
            while (1) switch (_context3.prev = _context3.next) {
              case 0:
                if (showLoadingPopUp) {
                  sweetalert2__WEBPACK_IMPORTED_MODULE_0___default().fire({
                    title: 'Uploading Files',
                    showConfirmButton: false,
                    showCancelButton: false,
                    allowOutsideClick: false
                  });
                  sweetalert2__WEBPACK_IMPORTED_MODULE_0___default().showLoading();
                }

                uploadedFiles = [];
                _context3.prev = 2;
                _iterator3 = _createForOfIteratorHelper(files);
                _context3.prev = 4;

                _iterator3.s();

              case 6:
                if ((_step3 = _iterator3.n()).done) {
                  _context3.next = 15;
                  break;
                }

                file = _step3.value;
                _context3.next = 10;
                return _uploadFile(file, path, fileService, uploadService);

              case 10:
                res = _context3.sent;
                uploadedFile = {
                  name: res['name'],
                  type: res['type'],
                  path: res['path'],
                  url: res['url'],
                  status: res['status']
                };
                uploadedFiles.push(uploadedFile);

              case 13:
                _context3.next = 6;
                break;

              case 15:
                _context3.next = 20;
                break;

              case 17:
                _context3.prev = 17;
                _context3.t0 = _context3["catch"](4);

                _iterator3.e(_context3.t0);

              case 20:
                _context3.prev = 20;

                _iterator3.f();

                return _context3.finish(20);

              case 23:
                _context3.next = 27;
                break;

              case 25:
                _context3.prev = 25;
                _context3.t1 = _context3["catch"](2);

              case 27:
                _context3.prev = 27;
                sweetalert2__WEBPACK_IMPORTED_MODULE_0___default().close();
                return _context3.finish(27);

              case 30:
                return _context3.abrupt("return", uploadedFiles);

              case 31:
              case "end":
                return _context3.stop();
            }
          }, _callee3, null, [[2, 25, 27, 30], [4, 17, 20, 23]]);
        }));
      };

      var _uploadFile = function _uploadFile(file, path, fileService, uploadService) {
        return (0, tslib__WEBPACK_IMPORTED_MODULE_1__.__awaiter)(void 0, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee6() {
          return _regeneratorRuntime().wrap(function _callee6$(_context6) {
            while (1) switch (_context6.prev = _context6.next) {
              case 0:
                return _context6.abrupt("return", new Promise(function (resolve, reject) {
                  return (0, tslib__WEBPACK_IMPORTED_MODULE_1__.__awaiter)(void 0, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee5() {
                    var value;
                    return _regeneratorRuntime().wrap(function _callee5$(_context5) {
                      while (1) switch (_context5.prev = _context5.next) {
                        case 0:
                          value = {
                            name: file.name,
                            type: file.type,
                            path: path
                          };
                          _context5.next = 3;
                          return fileService.getFilesSignedUrls(value).subscribe(function (response) {
                            return (0, tslib__WEBPACK_IMPORTED_MODULE_1__.__awaiter)(void 0, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee4() {
                              return _regeneratorRuntime().wrap(function _callee4$(_context4) {
                                while (1) switch (_context4.prev = _context4.next) {
                                  case 0:
                                    file['url'] = response.data.url.substring(0, response.data.url.search(/\?/));
                                    file['path'] = response.data.path;
                                    _context4.next = 4;
                                    return uploadService.uploadS3Sync(response.data.url, file);

                                  case 4:
                                    file['status'] = _context4.sent;
                                    resolve(file);

                                  case 6:
                                  case "end":
                                    return _context4.stop();
                                }
                              }, _callee4);
                            }));
                          }, function (error) {
                            file['status'] = false;
                            resolve(file);
                          });

                        case 3:
                        case "end":
                          return _context5.stop();
                      }
                    }, _callee5);
                  }));
                }));

              case 1:
              case "end":
                return _context6.stop();
            }
          }, _callee6);
        }));
      };

      var _compressAndUploadImage = function _compressAndUploadImage(file, fileService, toastr, heading) {
        return (0, tslib__WEBPACK_IMPORTED_MODULE_1__.__awaiter)(void 0, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee8() {
          return _regeneratorRuntime().wrap(function _callee8$(_context8) {
            while (1) switch (_context8.prev = _context8.next) {
              case 0:
                return _context8.abrupt("return", new Promise(function (resolve, reject) {
                  fileService.compressImage(file).subscribe(function (response) {
                    return (0, tslib__WEBPACK_IMPORTED_MODULE_1__.__awaiter)(void 0, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee7() {
                      var compressedImage;
                      return _regeneratorRuntime().wrap(function _callee7$(_context7) {
                        while (1) switch (_context7.prev = _context7.next) {
                          case 0:
                            if (+response.status === 200) {
                              compressedImage = response.data;
                              toastr.success('[' + heading + '] ', 'Image Succcessfully Uploaded');
                              resolve(compressedImage);
                            } else {
                              toastr.warning('[' + heading + '] ' + response.message, 'Invalid Response');
                              reject(response.message);
                            }

                          case 1:
                          case "end":
                            return _context7.stop();
                        }
                      }, _callee7);
                    }));
                  }, function (error) {
                    toastr.warning('[' + heading + '] Cannot access server endpoint!', 'Connection Error');
                    reject('Cannot access server endpoint');
                  });
                }));

              case 1:
              case "end":
                return _context8.stop();
            }
          }, _callee8);
        }));
      };

      var _loopingCompressImage = function _loopingCompressImage(files, fileService, toastr, heading, module) {
        return (0, tslib__WEBPACK_IMPORTED_MODULE_1__.__awaiter)(void 0, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee10() {
          var promises, productFilesUploaded;
          return _regeneratorRuntime().wrap(function _callee10$(_context10) {
            while (1) switch (_context10.prev = _context10.next) {
              case 0:
                promises = files.map(function (productFile) {
                  return (0, tslib__WEBPACK_IMPORTED_MODULE_1__.__awaiter)(void 0, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee9() {
                    var formData, compressedImage;
                    return _regeneratorRuntime().wrap(function _callee9$(_context9) {
                      while (1) switch (_context9.prev = _context9.next) {
                        case 0:
                          formData = new FormData();
                          formData.append('image', productFile.file, productFile.file.name);
                          formData.append('service', 'admission');
                          formData.append('module', module);
                          _context9.next = 6;
                          return _compressAndUploadImage(formData, fileService, toastr, heading);

                        case 6:
                          compressedImage = _context9.sent;
                          return _context9.abrupt("return", compressedImage);

                        case 8:
                        case "end":
                          return _context9.stop();
                      }
                    }, _callee9);
                  }));
                });
                _context10.next = 3;
                return Promise.all(promises);

              case 3:
                productFilesUploaded = _context10.sent;
                return _context10.abrupt("return", productFilesUploaded);

              case 5:
              case "end":
                return _context10.stop();
            }
          }, _callee10);
        }));
      };

      var _pureImageFileTypes = ['image/png', 'image/jpg', 'image/jpeg'];
      var _pureImageFileExtensions = ['png', 'jpg', 'jpeg'];
      var _imageFileTypes = ['image/png', 'image/gif', 'image/jpeg'];
      var _imageFileExtensions = ['png', 'gif', 'jpeg'];
      var _videoFileTypes = ['video/mp4', 'video/avi', 'video/quicktime', 'video/x-matroska', 'video/mpeg', 'video/mov'];
      var _videoFileExtensions = ['mp4', 'avi', 'mov'];
      var _audioFileTypes = ['audio/mpeg', 'audio/x-m4a', 'audio/wav', 'audio/vnd.dlna.adts'];
      var _audioFileExtensions = ['mp3', 'm4a', 'wav'];
      var _pdfFileTypes = ['application/pdf'];
      var _pdfFileExtensions = ['pdf'];
      var _officeFileTypes = ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/msword', 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'application/vnd.ms-powerpoint'];
      var _officeFileExtensions = ['doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx'];
      var _textFileTypes = ['text/plain'];
      var _textFileExtensions = ['txt'];
      var _compressedFileTypes = ['application/x-zip-compressed'];
      var _compressedFileExtensions = ['zip']; // TRIGGER

      /***/
    },

    /***/
    63784:
    /*!************************************!*\
      !*** ./src/app/@core/data/page.ts ***!
      \************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "PageParam": function PageParam() {
          return (
            /* binding */
            _PageParam
          );
        },

        /* harmony export */
        "PagedData": function PagedData() {
          return (
            /* binding */
            _PagedData
          );
        }
        /* harmony export */

      });

      var _PageParam = /*#__PURE__*/function () {
        function _PageParam(pageParam) {
          _classCallCheck(this, _PageParam);

          this.offset = 0; // The number of elements in the page

          this.size = 0; // The total number of elements

          this.total_elements = 0; // The total number of pages

          this.total_pages = 0; // The current page number

          this.page_number = 0; // sorting

          this.sort_type = 'single';
          this.sorts = [];

          if (this.sort_type && this.sort_type === 'multi' && pageParam.sorts) {
            this.sorts = pageParam.sorts;
          }
        }

        return _createClass(_PageParam, [{
          key: "fromPageInfo",
          value: function fromPageInfo(pageInfo) {
            var virtualization = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;

            if (!pageInfo) {
              return;
            }

            this.size = pageInfo.pageSize || 20;

            if (virtualization) {
              this.page_number = pageInfo.offset;
            } else {
              this.page_number = Math.floor(pageInfo.offset * pageInfo.pageSize / this.size);
            }

            this.offset = this.size * this.page_number || 0;
          }
        }, {
          key: "resetPage",
          value: function resetPage() {
            var pageSize = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 50;
            this.total_elements = 0;
            this.page_number = 0;
            return {
              pageSize: pageSize,
              offset: 0,
              count: 0,
              limit: 0
            };
          }
        }], [{
          key: "encode",
          value: function encode(pageParam) {
            return {
              size: pageParam.size,
              offset: pageParam.offset,
              sorts: JSON.stringify(pageParam.sorts)
            };
          }
        }]);
      }();

      var _PagedData = /*#__PURE__*/_createClass(function _PagedData() {
        _classCallCheck(this, _PagedData);

        this.data = new Array();
        this.page = new _PageParam();
      });
      /***/

    },

    /***/
    54326:
    /*!********************************************************!*\
      !*** ./src/app/@core/directives/after-if.directive.ts ***!
      \********************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AfterIfDirective": function AfterIfDirective() {
          return (
            /* binding */
            _AfterIfDirective
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var _AfterIfDirective = /*#__PURE__*/function () {
        function _AfterIfDirective() {
          _classCallCheck(this, _AfterIfDirective);

          // tslint:disable-next-line
          this.after = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
        }

        return _createClass(_AfterIfDirective, [{
          key: "ngAfterContentInit",
          value: function ngAfterContentInit() {
            var _this = this;

            setTimeout(function () {
              // timeout helps prevent unexpected change errors
              _this.after.next(_this);
            });
          }
        }]);
      }();

      _AfterIfDirective.ɵfac = function AfterIfDirective_Factory(t) {
        return new (t || _AfterIfDirective)();
      };

      _AfterIfDirective.ɵdir = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineDirective"]({
        type: _AfterIfDirective,
        selectors: [["", "after-if", ""]],
        outputs: {
          after: "after-if"
        }
      });
      /***/
    },

    /***/
    3001:
    /*!*******************************************************************!*\
      !*** ./src/app/@core/directives/column-hide-desktop.directive.ts ***!
      \*******************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "ColumnHideDesktopDirective": function ColumnHideDesktopDirective() {
          return (
            /* binding */
            _ColumnHideDesktopDirective
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var _ColumnHideDesktopDirective = /*#__PURE__*/function () {
        function _ColumnHideDesktopDirective(_templateRef, _viewContainer) {
          _classCallCheck(this, _ColumnHideDesktopDirective);

          this._templateRef = _templateRef;
          this._viewContainer = _viewContainer;
          this._visible = false;
        }

        return _createClass(_ColumnHideDesktopDirective, [{
          key: "ngAfterContentChecked",
          value: function ngAfterContentChecked() {
            if (window.innerWidth < 768) {
              this.show();
            } else {
              this.hide();
            }
          }
        }, {
          key: "show",
          value: function show() {
            if (this._visible) {
              return;
            }

            this._viewContainer.createEmbeddedView(this._templateRef);

            this._visible = true;
          }
        }, {
          key: "hide",
          value: function hide() {
            if (!this._visible) {
              return;
            }

            this._viewContainer.clear();

            this._visible = false;
          }
        }]);
      }();

      _ColumnHideDesktopDirective.ɵfac = function ColumnHideDesktopDirective_Factory(t) {
        return new (t || _ColumnHideDesktopDirective)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_0__.TemplateRef), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_0__.ViewContainerRef));
      };

      _ColumnHideDesktopDirective.ɵdir = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineDirective"]({
        type: _ColumnHideDesktopDirective,
        selectors: [["", "skrColumnHideDesktop", ""]]
      });
      /***/
    },

    /***/
    59922:
    /*!******************************************************************!*\
      !*** ./src/app/@core/directives/column-hide-mobile.directive.ts ***!
      \******************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "ColumnHideMobileDirective": function ColumnHideMobileDirective() {
          return (
            /* binding */
            _ColumnHideMobileDirective
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var _ColumnHideMobileDirective = /*#__PURE__*/function () {
        function _ColumnHideMobileDirective(_templateRef, _viewContainer) {
          _classCallCheck(this, _ColumnHideMobileDirective);

          this._templateRef = _templateRef;
          this._viewContainer = _viewContainer;
          this._visible = false;
        }

        return _createClass(_ColumnHideMobileDirective, [{
          key: "ngAfterContentChecked",
          value: function ngAfterContentChecked() {
            if (window.innerWidth >= 768) {
              this.show();
            } else {
              this.hide();
            }
          }
        }, {
          key: "show",
          value: function show() {
            if (this._visible) {
              return;
            }

            this._viewContainer.createEmbeddedView(this._templateRef);

            this._visible = true;
          }
        }, {
          key: "hide",
          value: function hide() {
            if (!this._visible) {
              return;
            }

            this._viewContainer.clear();

            this._visible = false;
          }
        }]);
      }();

      _ColumnHideMobileDirective.ɵfac = function ColumnHideMobileDirective_Factory(t) {
        return new (t || _ColumnHideMobileDirective)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_0__.TemplateRef), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_0__.ViewContainerRef));
      };

      _ColumnHideMobileDirective.ɵdir = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineDirective"]({
        type: _ColumnHideMobileDirective,
        selectors: [["", "skrColumnHideMobile", ""]]
      });
      /***/
    },

    /***/
    16013:
    /*!******************************************************!*\
      !*** ./src/app/@core/directives/directive.module.ts ***!
      \******************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "DirectiveModule": function DirectiveModule() {
          return (
            /* binding */
            _DirectiveModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _column_hide_mobile_directive__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./column-hide-mobile.directive */
      59922);
      /* harmony import */


      var _column_hide_desktop_directive__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ./column-hide-desktop.directive */
      3001);
      /* harmony import */


      var _after_if_directive__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./after-if.directive */
      54326);
      /* harmony import */


      var _registration_tiers_directive__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ./registration-tiers.directive */
      94379);
      /* harmony import */


      var _invalid_form_focus_directive__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ./invalid-form-focus.directive */
      48417);
      /* harmony import */


      var _parent_conditional_requirements_directive__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ./parent-conditional-requirements.directive */
      92648);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var _DirectiveModule = /*#__PURE__*/_createClass(function _DirectiveModule() {
        _classCallCheck(this, _DirectiveModule);
      });

      _DirectiveModule.ɵfac = function DirectiveModule_Factory(t) {
        return new (t || _DirectiveModule)();
      };

      _DirectiveModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineNgModule"]({
        type: _DirectiveModule
      });
      _DirectiveModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineInjector"]({
        imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_7__.CommonModule]]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsetNgModuleScope"](_DirectiveModule, {
          declarations: [_column_hide_mobile_directive__WEBPACK_IMPORTED_MODULE_0__.ColumnHideMobileDirective, _column_hide_desktop_directive__WEBPACK_IMPORTED_MODULE_1__.ColumnHideDesktopDirective, _after_if_directive__WEBPACK_IMPORTED_MODULE_2__.AfterIfDirective, _registration_tiers_directive__WEBPACK_IMPORTED_MODULE_3__.RegistrationTiersDirective, _invalid_form_focus_directive__WEBPACK_IMPORTED_MODULE_4__.InvalidFormFocusDirective, _parent_conditional_requirements_directive__WEBPACK_IMPORTED_MODULE_5__.ParentConditionalRequirementsDirective],
          imports: [_angular_common__WEBPACK_IMPORTED_MODULE_7__.CommonModule],
          exports: [_column_hide_desktop_directive__WEBPACK_IMPORTED_MODULE_1__.ColumnHideDesktopDirective, _column_hide_mobile_directive__WEBPACK_IMPORTED_MODULE_0__.ColumnHideMobileDirective, _after_if_directive__WEBPACK_IMPORTED_MODULE_2__.AfterIfDirective, _registration_tiers_directive__WEBPACK_IMPORTED_MODULE_3__.RegistrationTiersDirective, _invalid_form_focus_directive__WEBPACK_IMPORTED_MODULE_4__.InvalidFormFocusDirective, _parent_conditional_requirements_directive__WEBPACK_IMPORTED_MODULE_5__.ParentConditionalRequirementsDirective]
        });
      })();
      /***/

    },

    /***/
    48417:
    /*!******************************************************************!*\
      !*** ./src/app/@core/directives/invalid-form-focus.directive.ts ***!
      \******************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "InvalidFormFocusDirective": function InvalidFormFocusDirective() {
          return (
            /* binding */
            _InvalidFormFocusDirective
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /** Captures marked Next/Submit clicks and guides the user to the first invalid field. */


      var _InvalidFormFocusDirective = /*#__PURE__*/function () {
        function _InvalidFormFocusDirective(elementRef, toastr) {
          var _this2 = this;

          _classCallCheck(this, _InvalidFormFocusDirective);

          this.elementRef = elementRef;
          this.toastr = toastr;

          this.clickHandler = function (event) {
            return _this2.onCapturedClick(event);
          };

          this.glowTimer = null;
        }

        return _createClass(_InvalidFormFocusDirective, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.elementRef.nativeElement.addEventListener('click', this.clickHandler, true);
          }
        }, {
          key: "ngOnDestroy",
          value: function ngOnDestroy() {
            this.elementRef.nativeElement.removeEventListener('click', this.clickHandler, true);
            if (this.glowTimer) clearTimeout(this.glowTimer);
          }
        }, {
          key: "onCapturedClick",
          value: function onCapturedClick(event) {
            var _this3 = this;

            var target = event.target;
            var action = target && target.closest('button');
            var isValidationAction = action && (action.hasAttribute('data-validate-form') || action.type === 'submit' || /next|submit|selanjutnya|lanjut/i.test(action.textContent || ''));
            if (!isValidationAction || !this.skrInvalidFormFocus || this.skrInvalidFormFocus.valid) return;
            var advancesWithinCollection = /next\s+(student|sibling)/i.test(action.textContent || '');
            if (advancesWithinCollection && !this.findInvalidElement(true)) return;
            event.preventDefault();
            event.stopPropagation();
            event.stopImmediatePropagation();
            this.markTouched(this.skrInvalidFormFocus);
            setTimeout(function () {
              return _this3.revealFirstInvalid();
            }, 0);
            this.toastr.warning('Please complete the highlighted required field. / Mohon lengkapi kolom wajib yang ditandai.', 'Required Information', {
              position: _nebular_theme__WEBPACK_IMPORTED_MODULE_0__.NbGlobalPhysicalPosition.TOP_RIGHT
            });
          }
        }, {
          key: "markTouched",
          value: function markTouched(control) {
            var _this4 = this;

            control.markAsTouched();

            if (control instanceof _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormGroup || control instanceof _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormArray) {
              Object.keys(control.controls).forEach(function (key) {
                return _this4.markTouched(control.controls[key]);
              });
            }
          }
        }, {
          key: "revealFirstInvalid",
          value: function revealFirstInvalid() {
            var _this5 = this;

            var invalidElement = this.findInvalidElement(true) || this.findInvalidElement(false);
            if (!invalidElement) return;
            var field = invalidElement.closest('.form-group');

            if (!field.offsetParent && this.activateOwningTab(field)) {
              setTimeout(function () {
                return _this5.revealFirstInvalid();
              }, 50);
              return;
            }

            var tier = field.closest('.registration-tier');
            if (tier) this.openCustomSection(tier);
            var additionalSubsection = field.closest('.registration-additional-subsection');
            if (additionalSubsection) this.openCustomSection(additionalSubsection);
            var accordionItem = field.closest('nb-accordion-item');

            if (accordionItem) {
              var expandedControl = accordionItem.querySelector('[aria-expanded]');
              if (expandedControl && expandedControl.getAttribute('aria-expanded') === 'false') expandedControl.click();
            }

            field.classList.remove('required-field-glow');
            void field.offsetWidth;
            field.classList.add('required-field-glow');
            this.scrollVerticallyTo(field);
            var focusTarget = field.querySelector('input, textarea, select, button, [tabindex]');

            if (focusTarget) {
              setTimeout(function () {
                // Focusing normally may horizontally scroll an indented accordion body.
                // preventScroll keeps the form aligned while the vertical animation finishes.
                try {
                  focusTarget.focus({
                    preventScroll: true
                  });
                } catch (_error) {
                  focusTarget.focus();
                }
              }, 350);
            }

            if (this.glowTimer) clearTimeout(this.glowTimer);
            this.glowTimer = setTimeout(function () {
              return field.classList.remove('required-field-glow');
            }, 1800);
          }
        }, {
          key: "findInvalidElement",
          value: function findInvalidElement(visibleOnly) {
            var form = this.elementRef.nativeElement;
            return Array.from(form.querySelectorAll('.ng-invalid')).find(function (element) {
              if (element === form || !element.closest('.form-group')) return false;
              return !visibleOnly || !!element.offsetParent;
            });
          }
        }, {
          key: "activateOwningTab",
          value: function activateOwningTab(field) {
            var hiddenProfile = field.closest('.d-none');
            if (!hiddenProfile) return false;
            var rawIndex = hiddenProfile.getAttribute('formgroupname') || hiddenProfile.getAttribute('ng-reflect-name') || hiddenProfile.getAttribute('data-profile-index');
            var index = Number(rawIndex);
            if (!Number.isInteger(index)) return false;
            var tabs = this.elementRef.nativeElement.querySelectorAll('.student-tab-btn, .sibling-tab-btn, nb-tabset .tab-link');
            var tab = tabs.item(index);
            if (!tab) return false;
            tab.click();
            return true;
          }
        }, {
          key: "openCustomSection",
          value: function openCustomSection(section) {
            var header = section.querySelector(':scope > .registration-tier-header, :scope > .registration-additional-subsection-header');
            if (header && header.getAttribute('aria-expanded') !== 'true') header.click();
          }
        }, {
          key: "scrollVerticallyTo",
          value: function scrollVerticallyTo(field) {
            var scrollParent = field.parentElement;

            while (scrollParent) {
              var overflowY = window.getComputedStyle(scrollParent).overflowY;
              if (/(auto|scroll)/.test(overflowY) && scrollParent.scrollHeight > scrollParent.clientHeight) break;
              scrollParent = scrollParent.parentElement;
            }

            var fieldRect = field.getBoundingClientRect();
            var top = window.pageYOffset + fieldRect.top - (window.innerHeight - fieldRect.height) / 2;

            if (scrollParent) {
              var parentRect = scrollParent.getBoundingClientRect();
              top = scrollParent.scrollTop + fieldRect.top - parentRect.top - (scrollParent.clientHeight - fieldRect.height) / 2;
              scrollParent.scrollTo({
                top: top,
                left: scrollParent.scrollLeft,
                behavior: 'smooth'
              });
              return;
            }

            window.scrollTo({
              top: top,
              left: window.pageXOffset,
              behavior: 'smooth'
            });
          }
        }]);
      }();

      _InvalidFormFocusDirective.ɵfac = function InvalidFormFocusDirective_Factory(t) {
        return new (t || _InvalidFormFocusDirective)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_2__.ElementRef), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_0__.NbToastrService));
      };

      _InvalidFormFocusDirective.ɵdir = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineDirective"]({
        type: _InvalidFormFocusDirective,
        selectors: [["form", "skrInvalidFormFocus", ""]],
        inputs: {
          skrInvalidFormFocus: "skrInvalidFormFocus"
        }
      });
      /***/
    },

    /***/
    92648:
    /*!*******************************************************************************!*\
      !*** ./src/app/@core/directives/parent-conditional-requirements.directive.ts ***!
      \*******************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "ParentConditionalRequirementsDirective": function ParentConditionalRequirementsDirective() {
          return (
            /* binding */
            _ParentConditionalRequirementsDirective
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! rxjs/operators */
      57689);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /** Applies the shared parent rule to fixed external registration forms. */


      var _ParentConditionalRequirementsDirective = /*#__PURE__*/function () {
        function _ParentConditionalRequirementsDirective() {
          _classCallCheck(this, _ParentConditionalRequirementsDirective);

          this.parentSkipForm = false;
          this.nameSubscription = null;
        }

        return _createClass(_ParentConditionalRequirementsDirective, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.bindNameControl();
            this.applyRequirements();
          }
        }, {
          key: "ngOnChanges",
          value: function ngOnChanges(changes) {
            var _this6 = this;

            if (changes.skrParentRequirements && !changes.skrParentRequirements.firstChange) this.bindNameControl();
            setTimeout(function () {
              return _this6.applyRequirements();
            }, 0);
          }
        }, {
          key: "ngOnDestroy",
          value: function ngOnDestroy() {
            if (this.nameSubscription) this.nameSubscription.unsubscribe();
          }
        }, {
          key: "bindNameControl",
          value: function bindNameControl() {
            var _this7 = this;

            if (this.nameSubscription) this.nameSubscription.unsubscribe();
            var nameControl = this.skrParentRequirements && this.skrParentRequirements.get('parent_name');
            if (!nameControl) return;
            this.nameSubscription = nameControl.valueChanges.pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_0__.distinctUntilChanged)()).subscribe(function () {
              return _this7.applyRequirements();
            });
          }
        }, {
          key: "applyRequirements",
          value: function applyRequirements() {
            var _this8 = this;

            if (!this.skrParentRequirements || !this.parentType) return;
            var nameControl = this.skrParentRequirements.get('parent_name');
            var active = !this.parentSkipForm && (this.parentPrimaryContact === this.parentType || !!(nameControl && nameControl.value));
            var requiredControls = ['parent_name', 'cellular_number', 'address'];
            if (this.parentType === 'Guardian') requiredControls.splice(1, 0, 'gender');
            requiredControls.forEach(function (controlName) {
              var control = _this8.skrParentRequirements.get(controlName);

              if (!control) return;
              var validators = [];

              if (controlName === 'cellular_number') {
                validators.push(_angular_forms__WEBPACK_IMPORTED_MODULE_1__.Validators.pattern(/^(^\+62|62|^08)(\d{3,4}-?){2}\d{2,4}$/));
              }

              if (active) validators.push(_angular_forms__WEBPACK_IMPORTED_MODULE_1__.Validators.required);
              control.setValidators(validators);
              control.updateValueAndValidity({
                emitEvent: false
              });
            });
          }
        }]);
      }();

      _ParentConditionalRequirementsDirective.ɵfac = function ParentConditionalRequirementsDirective_Factory(t) {
        return new (t || _ParentConditionalRequirementsDirective)();
      };

      _ParentConditionalRequirementsDirective.ɵdir = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineDirective"]({
        type: _ParentConditionalRequirementsDirective,
        selectors: [["form", "skrParentRequirements", ""]],
        inputs: {
          skrParentRequirements: "skrParentRequirements",
          parentType: "parentType",
          parentPrimaryContact: "parentPrimaryContact",
          parentSkipForm: "parentSkipForm"
        },
        features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵNgOnChangesFeature"]]
      });
      /***/
    },

    /***/
    94379:
    /*!******************************************************************!*\
      !*** ./src/app/@core/directives/registration-tiers.directive.ts ***!
      \******************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "RegistrationTiersDirective": function RegistrationTiersDirective() {
          return (
            /* binding */
            _RegistrationTiersDirective
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /**
       * Adds the Required/Additional presentation tiers to an existing registration
       * accordion without recreating its Angular form controls. Field containers are
       * moved in the DOM, so their bindings, values, and submission payload stay intact.
       */


      var _RegistrationTiersDirective = /*#__PURE__*/function () {
        function _RegistrationTiersDirective(elementRef) {
          _classCallCheck(this, _RegistrationTiersDirective);

          this.elementRef = elementRef;
          this.skrRegistrationTiers = '';
          this.observer = null;
          this.sections = [];
          this.requiredMaster = null;
          this.requiredBody = null;
          this.additionalMaster = null;
          this.additionalBody = null;
          this.requiredCount = null;
          this.additionalCount = null;
          this.updateTimer = null;
          this.reorganizing = false;
        }

        return _createClass(_RegistrationTiersDirective, [{
          key: "ngAfterViewInit",
          value: function ngAfterViewInit() {
            var _this9 = this;

            setTimeout(function () {
              return _this9.initialize();
            }, 0);
          }
        }, {
          key: "ngOnDestroy",
          value: function ngOnDestroy() {
            if (this.observer) this.observer.disconnect();
            if (this.updateTimer) clearTimeout(this.updateTimer);
          }
        }, {
          key: "initialize",
          value: function initialize() {
            var _this10 = this;

            var accordion = this.elementRef.nativeElement;
            if (!accordion || accordion.dataset.registrationTiersReady === 'true') return;
            var items = Array.from(accordion.children).filter(function (child) {
              return child.tagName.toLowerCase() === 'nb-accordion-item';
            });
            if (!items.length || !accordion.parentElement) return;
            accordion.dataset.registrationTiersReady = 'true';
            accordion.classList.add('registration-subsection-accordion');
            var layout = document.createElement('div');
            layout.className = 'registration-tier-layout';
            this.requiredMaster = this.createMasterSection('Required Information', 'Informasi Wajib', true);
            this.requiredBody = this.requiredMaster.querySelector('.registration-tier-body');
            this.requiredCount = this.requiredMaster.querySelector('.registration-tier-count');
            this.additionalMaster = this.createMasterSection('Additional Information', 'Informasi Tambahan', false);
            this.additionalBody = this.additionalMaster.querySelector('.registration-tier-body');
            this.additionalCount = this.additionalMaster.querySelector('.registration-tier-count');
            accordion.parentElement.insertBefore(layout, accordion);
            layout.appendChild(this.requiredMaster);
            layout.appendChild(this.additionalMaster);
            this.requiredBody.appendChild(accordion);
            items.forEach(function (item, index) {
              return _this10.registerSection(item, index);
            });
            this.organizeFields();
            this.observer = new MutationObserver(function () {
              return _this10.scheduleOrganize();
            });
            this.observer.observe(layout, {
              childList: true,
              subtree: true,
              characterData: true
            });
          }
        }, {
          key: "createMasterSection",
          value: function createMasterSection(english, indo, expanded) {
            var section = document.createElement('section');
            section.className = "registration-tier ".concat(expanded ? 'is-expanded' : '');
            var header = document.createElement('button');
            header.type = 'button';
            header.className = 'registration-tier-header';
            header.setAttribute('aria-expanded', expanded ? 'true' : 'false');
            header.innerHTML = "\n      <span class=\"registration-tier-title text-uppercase\">\n        <strong>".concat(english, "</strong>\n        <em>").concat(indo, "</em>\n      </span>\n      <span class=\"registration-tier-meta\">\n        <span class=\"registration-tier-count\"></span>\n        <span class=\"registration-tier-chevron\" aria-hidden=\"true\">\u2304</span>\n      </span>");
            var body = document.createElement('div');
            body.className = 'registration-tier-body';
            body.hidden = !expanded;
            header.addEventListener('click', function () {
              var open = header.getAttribute('aria-expanded') !== 'true';
              header.setAttribute('aria-expanded', open ? 'true' : 'false');
              section.classList.toggle('is-expanded', open);
              body.hidden = !open;
            });
            section.appendChild(header);
            section.appendChild(body);
            return section;
          }
        }, {
          key: "registerSection",
          value: function registerSection(item, index) {
            var header = item.querySelector('nb-accordion-item-header');
            var itemBody = item.querySelector('nb-accordion-item-body .item-body');
            if (!header || !itemBody) return;
            var requiredTarget = this.findFieldRow(itemBody);
            if (!requiredTarget) return;
            var additionalSection = document.createElement('section');
            additionalSection.className = 'registration-additional-subsection';
            additionalSection.dataset.sectionIndex = "".concat(index);
            var additionalHeader = document.createElement('button');
            additionalHeader.type = 'button';
            additionalHeader.className = 'registration-additional-subsection-header';
            additionalHeader.setAttribute('aria-expanded', 'false');
            var translatedTitle = header.querySelector('.text-uppercase');
            additionalHeader.innerHTML = "<span class=\"text-uppercase\">".concat(translatedTitle ? translatedTitle.innerHTML : header.textContent, "</span><span class=\"registration-tier-chevron\">\u2304</span>");
            var additionalContent = document.createElement('div');
            additionalContent.className = 'registration-additional-subsection-body';
            additionalContent.hidden = true;
            var additionalTarget = document.createElement('div');
            additionalTarget.className = 'row';
            additionalContent.appendChild(additionalTarget);
            additionalHeader.addEventListener('click', function () {
              var open = additionalHeader.getAttribute('aria-expanded') !== 'true';
              additionalHeader.setAttribute('aria-expanded', open ? 'true' : 'false');
              additionalSection.classList.toggle('is-expanded', open);
              additionalContent.hidden = !open;
            });
            additionalSection.appendChild(additionalHeader);
            additionalSection.appendChild(additionalContent);
            this.additionalBody.appendChild(additionalSection);
            var fields = this.findFields(item);
            fields.forEach(function (field) {
              field.dataset.registrationSectionIndex = "".concat(index);
            });
            this.sections.push({
              item: item,
              requiredTarget: requiredTarget,
              additionalSection: additionalSection,
              additionalTarget: additionalTarget,
              fields: fields
            });
          }
        }, {
          key: "findFieldRow",
          value: function findFieldRow(itemBody) {
            var _this11 = this;

            var rows = Array.from(itemBody.querySelectorAll('.row'));
            return rows.find(function (row) {
              return _this11.findFields(row).length > 0;
            }) || itemBody;
          }
        }, {
          key: "findFields",
          value: function findFields(root) {
            return Array.from(root.querySelectorAll('.form-group')).filter(function (field) {
              var closestItem = field.closest('nb-accordion-item');
              var rootItem = root.closest('nb-accordion-item');
              return !rootItem || closestItem === rootItem;
            });
          }
        }, {
          key: "isRequired",
          value: function isRequired(field) {
            if (field.querySelector('[required], [aria-required="true"]')) return true;
            return Array.from(field.querySelectorAll('label .text-danger, label.text-danger')).some(function (marker) {
              return (marker.textContent || '').indexOf('*') !== -1;
            });
          }
        }, {
          key: "scheduleOrganize",
          value: function scheduleOrganize() {
            var _this12 = this;

            if (this.reorganizing) return;
            if (this.updateTimer) clearTimeout(this.updateTimer);
            this.updateTimer = setTimeout(function () {
              return _this12.organizeFields();
            }, 0);
          }
        }, {
          key: "organizeFields",
          value: function organizeFields() {
            var _this13 = this;

            if (!this.requiredMaster || !this.additionalMaster) return;
            this.reorganizing = true;
            var requiredTotal = 0;
            var additionalTotal = 0;
            this.sections.forEach(function (section) {
              var discovered = [].concat(_toConsumableArray(_this13.findFields(section.item)), _toConsumableArray(_this13.findFields(section.additionalTarget))).filter(function (field, index, fields) {
                return fields.indexOf(field) === index;
              });
              discovered.forEach(function (field) {
                if (section.fields.indexOf(field) === -1) section.fields.push(field);
              });
              var requiredInSection = 0;
              var additionalInSection = 0;
              section.fields.forEach(function (field) {
                if (_this13.isRequired(field)) {
                  requiredInSection++;
                  if (field.parentElement !== section.requiredTarget) section.requiredTarget.appendChild(field);
                } else {
                  additionalInSection++;
                  if (field.parentElement !== section.additionalTarget) section.additionalTarget.appendChild(field);
                }
              });
              requiredTotal += requiredInSection;
              additionalTotal += additionalInSection;
              section.item.style.display = requiredInSection ? '' : 'none';
              section.additionalSection.style.display = additionalInSection ? '' : 'none';
            });
            this.requiredMaster.style.display = requiredTotal ? '' : 'none';
            this.additionalMaster.style.display = additionalTotal ? '' : 'none';
            this.requiredCount.textContent = requiredTotal ? "".concat(requiredTotal) : '';
            this.additionalCount.textContent = additionalTotal ? "".concat(additionalTotal) : '';
            setTimeout(function () {
              return _this13.reorganizing = false;
            }, 0);
          }
        }]);
      }();

      _RegistrationTiersDirective.ɵfac = function RegistrationTiersDirective_Factory(t) {
        return new (t || _RegistrationTiersDirective)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_0__.ElementRef));
      };

      _RegistrationTiersDirective.ɵdir = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineDirective"]({
        type: _RegistrationTiersDirective,
        selectors: [["", "skrRegistrationTiers", ""]],
        inputs: {
          skrRegistrationTiers: "skrRegistrationTiers"
        }
      });
      /***/
    },

    /***/
    51266:
    /*!*******************************************************************************************!*\
      !*** ./src/app/@theme/components/select-options/academic-year/academic-year.component.ts ***!
      \*******************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AcademicYearComponent": function AcademicYearComponent() {
          return (
            /* binding */
            _AcademicYearComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../@core/data/code */
      93605);
      /* harmony import */


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _core_utils_config_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../../@core/utils/config.service */
      95698);
      /* harmony import */


      var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @ng-select/ng-select */
      21499);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);

      var _c0 = ["selectAcademicYear"];

      function AcademicYearComponent_ng_template_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](0);
        }

        if (rf & 2) {
          var item_r2 = ctx.item;

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", item_r2.academic_year_val || "Unnamed group", " ");
        }
      }

      var _AcademicYearComponent = /*#__PURE__*/function () {
        function _AcademicYearComponent(admissionService, toastr, ref, config) {
          _classCallCheck(this, _AcademicYearComponent);

          this.admissionService = admissionService;
          this.toastr = toastr;
          this.ref = ref;
          this.config = config;
          this.loading = false;
          this.shape = 'Rectangle';
          this.isEdit = false;
          this.size = 'medium';
          this.placeholder = null;
          this.all = false;
          this.multiple = false;
          this.isDisabled = false;
          this.academicYearId = null;
          this.academicYear = null;
          this.defaultAcademicYearOffset = null;
          this.usingLocalStorage = true;
          this.localStorageName = 'client.select_academic_year';
          this.tag = null;
          this.academicYearChanged = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
          this.selectedItem = null;
          this.items = [];
          this.val_json = null;
          this.error = null;
        }

        return _createClass(_AcademicYearComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.getAcademicYears();
          }
        }, {
          key: "onChangeSelected",
          value: function onChangeSelected() {
            if (!this.selectedItem) {
              this.selectedItem = null;
              this.academicYearChanged.emit(null);
              this.onClearLocalStorage();
              return;
            }

            this.academicYearChanged.emit(this.selectedItem);
            this.onSaveLocalStorage();
          }
        }, {
          key: "getAcademicYears",
          value: function getAcademicYears() {
            var _this14 = this;

            this.selectedItem = null;
            this.items = [];

            if (this.isDisabled) {
              return;
            }

            this.loading = true;

            if (this.subscriber) {
              this.subscriber.unsubscribe();
            }

            this.subscriber = this.admissionService.getAdmissionAcademicYears({
              tag: this.tag || null
            }).subscribe(function (res) {
              if (res.status) {
                _this14.items = res.data.slice();

                if (_this14.academicYearId) {
                  _this14.selectedItem = _this14.items.find(function (i) {
                    return +i.academic_year_id === +_this14.academicYearId;
                  });

                  _this14.onChangeSelected();

                  _this14.ref.detectChanges();
                } else if (_this14.defaultAcademicYearOffset !== null && _this14.defaultAcademicYearOffset !== undefined) {
                  _this14.onSelectDefaultAcademicYear();
                } else {
                  _this14.onCheckLocalStorage();
                }

                if (_this14.items.length <= 0) {
                  _this14.items = [];
                  _this14.loading = false;

                  _this14.ref.detectChanges();

                  return;
                }
              } else {
                _this14.loading = false;

                _this14.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this14.loading = false;

              _this14.ref.detectChanges();
            }, function (err) {
              _this14.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this14.loading = false;

              _this14.ref.detectChanges();
            });
          } // getCurrentAcademicYear() {
          //   this.academicService.getCurrentAcademicYear()
          //     .subscribe(res => {
          //       if (res.status) {
          //         const currentAcademicYear = res.data;
          //
          //         if (currentAcademicYear) {
          //           this.selectedItem = currentAcademicYear;
          //           this.onChangeSelected();
          //           // this.autoSelectValueFirstTime();
          //         }
          //
          //       } else {
          //         this.toastr.danger(res.message, code.error.error);
          //       }
          //       this.loading = false;
          //     }, err => {
          //       this.toastr.danger(code.error.internal_server_error, code.error.error);
          //       this.loading = false;
          //     });
          // }

        }, {
          key: "onCheckLocalStorage",
          value: function onCheckLocalStorage() {
            if (!this.localStorageName || !this.usingLocalStorage) {
              return;
            }

            var val = this.config.getConfig(this.localStorageName);

            if (!val) {
              return;
            }

            var val_json = JSON.parse(val);
            this.selectedItem = this.items.find(function (academicYear) {
              return +academicYear.academic_year_id === +val_json.academic_year_id;
            });

            if (!this.selectedItem) {
              this.loading = false;
              this.ref.detectChanges();
            }

            this.onChangeSelected();
            this.loading = false;
            this.ref.detectChanges();
          }
        }, {
          key: "onSelectDefaultAcademicYear",
          value: function onSelectDefaultAcademicYear() {
            var startYear = new Date().getFullYear() + +this.defaultAcademicYearOffset;
            var academicYearVal = "".concat(startYear, "-").concat(startYear + 1);
            this.selectedItem = this.items.find(function (academicYear) {
              return academicYear.academic_year_val === academicYearVal;
            });

            if (this.selectedItem) {
              this.onChangeSelected();
            }

            this.loading = false;
            this.ref.detectChanges();
          }
        }, {
          key: "onSaveLocalStorage",
          value: function onSaveLocalStorage() {
            if (!this.usingLocalStorage || !this.selectedItem) {
              return;
            }

            this.config.setConfig(this.localStorageName, JSON.stringify({
              academic_year_id: this.selectedItem.academic_year_id
            }));
          }
        }, {
          key: "onClearLocalStorage",
          value: function onClearLocalStorage() {
            if (!this.usingLocalStorage) {
              return;
            }

            this.config.unsetConfig(this.localStorageName);
          }
        }, {
          key: "ngOnChanges",
          value: function ngOnChanges(changes) {
            var _this15 = this;

            if (!this.selectedItem) {
              return;
            }

            this.selectedItem = null;

            if (changes.academic_year_id && this.academicYearId) {
              if (this.items.length > 0) {
                this.selectedItem = this.items.find(function (i) {
                  return +i.academic_year_id === +_this15.academicYearId;
                });
                this.onChangeSelected();
              } else {
                this.getAcademicYears();
              }

              return;
            }

            this.academicYearChanged.emit(null);
          }
        }]);
      }();

      _AcademicYearComponent.ɵfac = function AcademicYearComponent_Factory(t) {
        return new (t || _AcademicYearComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_1__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_4__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_3__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_core_utils_config_service__WEBPACK_IMPORTED_MODULE_2__.ConfigService));
      };

      _AcademicYearComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
        type: _AcademicYearComponent,
        selectors: [["skr-select-academic-year"]],
        viewQuery: function AcademicYearComponent_Query(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵviewQuery"](_c0, 5);
          }

          if (rf & 2) {
            var _t;

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵloadQuery"]()) && (ctx.selectAcademicYear = _t.first);
          }
        },
        inputs: {
          shape: "shape",
          isEdit: "isEdit",
          size: "size",
          placeholder: "placeholder",
          all: "all",
          multiple: "multiple",
          isDisabled: "isDisabled",
          academicYearId: "academicYearId",
          academicYear: "academicYear",
          defaultAcademicYearOffset: "defaultAcademicYearOffset",
          usingLocalStorage: "usingLocalStorage",
          localStorageName: "localStorageName",
          tag: "tag"
        },
        outputs: {
          academicYearChanged: "academicYearChanged"
        },
        features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵNgOnChangesFeature"]],
        decls: 5,
        vars: 10,
        consts: [["bindLabel", "academic_year_val", 3, "ngModel", "disabled", "items", "loading", "multiple", "placeholder", "change", "ngModelChange"], ["selectAcademicYear", ""], ["ng-optgroup-tmp", ""]],
        template: function AcademicYearComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ng-select", 0, 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("change", function AcademicYearComponent_Template_ng_select_change_0_listener() {
              return ctx.onChangeSelected();
            })("ngModelChange", function AcademicYearComponent_Template_ng_select_ngModelChange_0_listener($event) {
              return ctx.selectedItem = $event;
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](2, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](3, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](4, AcademicYearComponent_ng_template_4_Template, 1, 1, "ng-template", 2);

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpropertyInterpolate"]("placeholder", ctx.placeholder ? ctx.placeholder : _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](2, 6, ctx.all ? "main.all" : "main.select").concat(" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](3, 8, "main.academic_year")));

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngModel", ctx.selectedItem)("disabled", ctx.isDisabled || ctx.isEdit)("items", ctx.items)("loading", ctx.loading)("multiple", ctx.multiple);
          }
        },
        directives: [_ng_select_ng_select__WEBPACK_IMPORTED_MODULE_5__.NgSelectComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgModel, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_5__["ɵg"]],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_7__.TranslatePipe],
        styles: [".ng-select.ng-select-opened[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]{background:#fff;border-color:#b3b3b3 #ccc #d9d9d9}.ng-select.ng-select-opened[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]:hover{box-shadow:none}.ng-select.ng-select-opened[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]   .ng-arrow[_ngcontent-%COMP%]{top:-2px;border-color:transparent transparent #999;border-width:0 5px 5px}.ng-select.ng-select-opened[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]   .ng-arrow[_ngcontent-%COMP%]:hover{border-color:transparent transparent #333}.ng-select.ng-select-opened.ng-select-top[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]{border-top-right-radius:0;border-top-left-radius:0}.ng-select.ng-select-opened.ng-select-right[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]{border-top-right-radius:0;border-bottom-right-radius:0}.ng-select.ng-select-opened.ng-select-bottom[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]{border-bottom-right-radius:0;border-bottom-left-radius:0}.ng-select.ng-select-opened.ng-select-left[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]{border-top-left-radius:0;border-bottom-left-radius:0}.ng-select.ng-select-focused[_ngcontent-%COMP%]:not(.ng-select-opened) > .ng-select-container[_ngcontent-%COMP%]{border-color:#007eff;box-shadow:inset 0 1px 1px rgba(0,0,0,0.075),0 0 0 3px rgba(0,126,255,0.1)}.ng-select.ng-select-disabled[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]{background-color:#f9f9f9}.ng-select[_ngcontent-%COMP%]   .ng-has-value[_ngcontent-%COMP%]   .ng-placeholder[_ngcontent-%COMP%]{display:none}.ng-select[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]{color:#333;background-color:#fff;border-radius:4px;border:1px solid #ccc;min-height:36px;align-items:center}.ng-select[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]:hover{box-shadow:0 1px 0 rgba(0,0,0,0.06)}.ng-select[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]{align-items:center;padding-left:10px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]{padding-right:10px;padding-left:0}.ng-select[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-placeholder[_ngcontent-%COMP%]{color:#999}.ng-select.ng-select-single[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]{height:36px}.ng-select.ng-select-single[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-input[_ngcontent-%COMP%]{top:5px;left:0;padding-left:10px;padding-right:50px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-single[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-input[_ngcontent-%COMP%]{padding-right:10px;padding-left:50px}.ng-select.ng-select-multiple.ng-select-disabled[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]{background-color:#f9f9f9;border:1px solid #e6e6e6}.ng-select.ng-select-multiple.ng-select-disabled[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-label[_ngcontent-%COMP%]{padding:0 5px}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]{padding-top:5px;padding-left:7px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]{padding-right:7px;padding-left:0}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]{font-size:.9em;margin-bottom:5px;color:#333;background-color:#ebf5ff;border-radius:2px;margin-right:5px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]{margin-right:0;margin-left:5px}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value.ng-value-disabled[_ngcontent-%COMP%]{background-color:#f9f9f9}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value.ng-value-disabled[_ngcontent-%COMP%]   .ng-value-label[_ngcontent-%COMP%]{padding-left:5px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value.ng-value-disabled[_ngcontent-%COMP%]   .ng-value-label[_ngcontent-%COMP%]{padding-left:0;padding-right:5px}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-label[_ngcontent-%COMP%]{display:inline-block;padding:1px 5px}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-icon[_ngcontent-%COMP%]{display:inline-block;padding:1px 5px}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-icon[_ngcontent-%COMP%]:hover{background-color:#d1e8ff}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-icon.left[_ngcontent-%COMP%]{border-right:1px solid #b8dbff}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-icon.left[_ngcontent-%COMP%]{border-left:1px solid #b8dbff;border-right:none}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-icon.right[_ngcontent-%COMP%]{border-left:1px solid #b8dbff}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-icon.right[_ngcontent-%COMP%]{border-left:0;border-right:1px solid #b8dbff}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-input[_ngcontent-%COMP%]{padding:0 0 3px 3px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-input[_ngcontent-%COMP%]{padding:0 3px 3px 0}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-input[_ngcontent-%COMP%] > input[_ngcontent-%COMP%]{color:#000}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-placeholder[_ngcontent-%COMP%]{top:5px;padding-bottom:5px;padding-left:3px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-placeholder[_ngcontent-%COMP%]{padding-right:3px;padding-left:0}.ng-select[_ngcontent-%COMP%]   .ng-clear-wrapper[_ngcontent-%COMP%]{color:#999}.ng-select[_ngcontent-%COMP%]   .ng-clear-wrapper[_ngcontent-%COMP%]:hover   .ng-clear[_ngcontent-%COMP%]{color:#D0021B}.ng-select[_ngcontent-%COMP%]   .ng-spinner-zone[_ngcontent-%COMP%]{padding:5px 5px 0 0}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select[_ngcontent-%COMP%]   .ng-spinner-zone[_ngcontent-%COMP%]{padding:5px 0 0 5px}.ng-select[_ngcontent-%COMP%]   .ng-arrow-wrapper[_ngcontent-%COMP%]{width:25px;padding-right:5px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select[_ngcontent-%COMP%]   .ng-arrow-wrapper[_ngcontent-%COMP%]{padding-left:5px;padding-right:0}.ng-select[_ngcontent-%COMP%]   .ng-arrow-wrapper[_ngcontent-%COMP%]:hover   .ng-arrow[_ngcontent-%COMP%]{border-top-color:#666}.ng-select[_ngcontent-%COMP%]   .ng-arrow-wrapper[_ngcontent-%COMP%]   .ng-arrow[_ngcontent-%COMP%]{border-color:#999 transparent transparent;border-style:solid;border-width:5px 5px 2.5px}.ng-dropdown-panel[_ngcontent-%COMP%]{background-color:#fff;border:1px solid #ccc;box-shadow:0 1px 0 rgba(0,0,0,0.06);left:0}.ng-dropdown-panel.ng-select-top[_ngcontent-%COMP%]{bottom:100%;border-top-right-radius:4px;border-top-left-radius:4px;border-bottom-color:#e6e6e6;margin-bottom:-1px}.ng-dropdown-panel.ng-select-top[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]:first-child{border-top-right-radius:4px;border-top-left-radius:4px}.ng-dropdown-panel.ng-select-right[_ngcontent-%COMP%]{left:100%;top:0;border-top-right-radius:4px;border-bottom-right-radius:4px;border-bottom-left-radius:4px;border-bottom-color:#e6e6e6;margin-bottom:-1px}.ng-dropdown-panel.ng-select-right[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]:first-child{border-top-right-radius:4px}.ng-dropdown-panel.ng-select-bottom[_ngcontent-%COMP%]{top:100%;border-bottom-right-radius:4px;border-bottom-left-radius:4px;border-top-color:#e6e6e6;margin-top:-1px}.ng-dropdown-panel.ng-select-bottom[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]:last-child{border-bottom-right-radius:4px;border-bottom-left-radius:4px}.ng-dropdown-panel.ng-select-left[_ngcontent-%COMP%]{left:-100%;top:0;border-top-left-radius:4px;border-bottom-right-radius:4px;border-bottom-left-radius:4px;border-bottom-color:#e6e6e6;margin-bottom:-1px}.ng-dropdown-panel.ng-select-left[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]:first-child{border-top-left-radius:4px}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-header[_ngcontent-%COMP%]{border-bottom:1px solid #ccc;padding:5px 7px}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-footer[_ngcontent-%COMP%]{border-top:1px solid #ccc;padding:5px 7px}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-optgroup[_ngcontent-%COMP%]{user-select:none;padding:8px 10px;font-weight:500;color:rgba(0,0,0,0.54);cursor:pointer}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-optgroup.ng-option-disabled[_ngcontent-%COMP%]{cursor:default}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-optgroup.ng-option-marked[_ngcontent-%COMP%]{background-color:#f5faff}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-optgroup.ng-option-selected[_ngcontent-%COMP%], .ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-optgroup.ng-option-selected.ng-option-marked[_ngcontent-%COMP%]{background-color:#ebf5ff;font-weight:600}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]{background-color:#fff;color:rgba(0,0,0,0.87);padding:8px 10px}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-selected[_ngcontent-%COMP%], .ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-selected.ng-option-marked[_ngcontent-%COMP%]{color:#333;background-color:#ebf5ff}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-selected[_ngcontent-%COMP%]   .ng-option-label[_ngcontent-%COMP%], .ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-selected.ng-option-marked[_ngcontent-%COMP%]   .ng-option-label[_ngcontent-%COMP%]{font-weight:600}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-marked[_ngcontent-%COMP%]{background-color:#f5faff;color:#333}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-disabled[_ngcontent-%COMP%]{color:#ccc}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-child[_ngcontent-%COMP%]{padding-left:22px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-child[_ngcontent-%COMP%]{padding-right:22px;padding-left:0}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]   .ng-tag-label[_ngcontent-%COMP%]{font-size:80%;font-weight:400;padding-right:5px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]   .ng-tag-label[_ngcontent-%COMP%]{padding-left:5px;padding-right:0}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-dropdown-panel[_ngcontent-%COMP%]{direction:rtl;text-align:right}  .ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    34297:
    /*!****************************************************************************************!*\
      !*** ./src/app/@theme/components/select-options/academic-year/academic-year.module.ts ***!
      \****************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AcademicYearModule": function AcademicYearModule() {
          return (
            /* binding */
            _AcademicYearModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _academic_year_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./academic-year.component */
      51266);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @ng-select/ng-select */
      21499);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var _AcademicYearModule = /*#__PURE__*/_createClass(function _AcademicYearModule() {
        _classCallCheck(this, _AcademicYearModule);
      });

      _AcademicYearModule.ɵfac = function AcademicYearModule_Factory(t) {
        return new (t || _AcademicYearModule)();
      };

      _AcademicYearModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({
        type: _AcademicYearModule
      });
      _AcademicYearModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({
        imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbSelectModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbLayoutModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbCardModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbSpinnerModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormsModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_6__.NgSelectModule]]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](_AcademicYearModule, {
          declarations: [_academic_year_component__WEBPACK_IMPORTED_MODULE_0__.AcademicYearComponent],
          imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbSelectModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbLayoutModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbCardModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbSpinnerModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormsModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_6__.NgSelectModule],
          exports: [_academic_year_component__WEBPACK_IMPORTED_MODULE_0__.AcademicYearComponent]
        });
      })();
      /***/

    },

    /***/
    23183:
    /*!*******************************************************************************************************!*\
      !*** ./src/app/@theme/components/select-options/year-level-filtered/year-level-filtered.component.ts ***!
      \*******************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "YearLevelFilteredComponent": function YearLevelFilteredComponent() {
          return (
            /* binding */
            _YearLevelFilteredComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! tslib */
      65353);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../@core/data/code */
      93605);
      /* harmony import */


      var rxjs__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! rxjs */
      49688);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! sweetalert2 */
      3420);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_1__);
      /* harmony import */


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _core_utils_config_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../../@core/utils/config.service */
      95698);
      /* harmony import */


      var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../../@core/api/auth.service */
      20586);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! @ng-select/ng-select */
      21499);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);

      var _c0 = ["selectYearLevelFiltered"];
      var _c1 = ["selectYearLevelFilteredGroupByPathway"];

      function YearLevelFilteredComponent_ng_container_0_ng_template_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](0);
        }

        if (rf & 2) {
          var item_r3 = ctx.item;

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", item_r3.pathway_name || "Unnamed group", " ");
        }
      }

      function YearLevelFilteredComponent_ng_container_0_Template(rf, ctx) {
        if (rf & 1) {
          var _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](1, "ng-select", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("change", function YearLevelFilteredComponent_ng_container_0_Template_ng_select_change_1_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r5);

            var ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();

            return ctx_r4.onChangeSelected();
          })("ngModelChange", function YearLevelFilteredComponent_ng_container_0_Template_ng_select_ngModelChange_1_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r5);

            var ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();

            return ctx_r6.selectedItem = $event;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](4, YearLevelFilteredComponent_ng_container_0_ng_template_4_Template, 1, 1, "ng-template", 2);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpropertyInterpolate2"]("placeholder", "", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](2, 10, ctx_r0.all ? "main.all" : "main.select"), " ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](3, 12, ctx_r0.placeholder), "");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngModel", ctx_r0.selectedItem)("disabled", ctx_r0.isDisabled)("readonly", ctx_r0.isReadOnly)("items", ctx_r0.items)("loading", ctx_r0.loading)("multiple", ctx_r0.multiple)("selectableGroup", false)("groupBy", ctx_r0.groupByPathway ? "pathway_name" : null);
        }
      }

      function YearLevelFilteredComponent_ng_container_1_Template(rf, ctx) {
        if (rf & 1) {
          var _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](1, "ng-select", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("change", function YearLevelFilteredComponent_ng_container_1_Template_ng_select_change_1_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r8);

            var ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();

            return ctx_r7.onChangeSelected();
          })("ngModelChange", function YearLevelFilteredComponent_ng_container_1_Template_ng_select_ngModelChange_1_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r8);

            var ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();

            return ctx_r9.selectedItem = $event;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpropertyInterpolate2"]("placeholder", "", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](2, 8, ctx_r1.all ? "other.school_setting_academic.form.all" : "other.school_setting_academic.form.select"), " ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](3, 10, ctx_r1.placeholder), "");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngModel", ctx_r1.selectedItem)("disabled", ctx_r1.isDisabled)("items", ctx_r1.items)("loading", ctx_r1.loading)("multiple", ctx_r1.multiple)("selectableGroup", false);
        }
      }

      var _YearLevelFilteredComponent = /*#__PURE__*/function () {
        function _YearLevelFilteredComponent(admissionService, toastr, ref, config, authService) {
          _classCallCheck(this, _YearLevelFilteredComponent);

          this.admissionService = admissionService;
          this.toastr = toastr;
          this.ref = ref;
          this.config = config;
          this.authService = authService;
          this.localStorageName = 'client.select_year_level_filtered';
          this.loading = false;
          this.shape = 'Rectangle';
          this.size = 'medium';
          this.placeholder = 'other.menu_admission.batch.add.year_level_name';
          this.all = false;
          this.bypassUserAccess = false;
          this.multiple = false;
          this.isDisabled = false;
          this.isReadOnly = false;
          this.groupByPathway = true;
          this.academicYear = null;
          this.periodId = null;
          this.periodIds = [];
          this.isAllPeriod = false;
          this.isMultiplePeriod = false;
          this.angkatan = null;
          this.schoolLevelId = null;
          this.schoolLocationId = null;
          this.yearLevelId = null;
          this.withUnallocated = false;
          this.usingLocalStorage = true;
          this.setTimer = 0;
          this.yearLevels = new _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormArray([]);
          this.batches = [];
          this.batchId = null;
          this.studentIndex = null;
          this.yearLevelChanged = new _angular_core__WEBPACK_IMPORTED_MODULE_5__.EventEmitter();
          this.selectedItem = null;
          this.items = [];
        }

        return _createClass(_YearLevelFilteredComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            var _this16 = this;

            this.setTimer = +this.setTimer * 1000;
            (0, rxjs__WEBPACK_IMPORTED_MODULE_7__.timer)(+this.setTimer).subscribe(function () {
              _this16.getFilteredYearLevels();
            });
          }
        }, {
          key: "onChangeSelected",
          value: function onChangeSelected() {
            var _this17 = this;

            if (this.selectedItem && this.selectedItem.year_level_batch_full) {
              sweetalert2__WEBPACK_IMPORTED_MODULE_1___default().fire({
                title: 'Year Level is Full',
                text: 'Please Select Another Year Level',
                icon: 'warning',
                confirmButtonColor: '#3085d6',
                confirmButtonText: 'OK',
                allowOutsideClick: false
              }).then(function () {
                _this17.selectedItem = null;

                _this17.ref.detectChanges();
              });
              return;
            }

            this.yearLevelChanged.emit(this.selectedItem);

            if (this.selectedItem !== null) {
              this.onSaveLocalStorage();
            }
          }
        }, {
          key: "getFilteredYearLevels",
          value: function getFilteredYearLevels() {
            var _this18 = this;

            if (this.isDisabled) {
              return;
            }

            this.loading = true;

            if (this.subscriber) {
              this.subscriber.unsubscribe();
            }

            this.subscriber = this.admissionService.getFilteredYearLevels({
              academic_year: this.academicYear,
              period_id: this.periodId,
              is_all_period: this.isAllPeriod,
              is_multiple_period: this.isMultiplePeriod,
              period_ids: this.periodIds,
              angkatan: this.angkatan,
              school_level_id: this.schoolLevelId,
              school_location_id: this.schoolLocationId,
              group_by_pathway: this.groupByPathway,
              batch_id: this.batchId
            }).subscribe(function (res) {
              return (0, tslib__WEBPACK_IMPORTED_MODULE_8__.__awaiter)(_this18, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee11() {
                var _this19 = this;

                var closedYearLevels, closedYearLevelIds, batchesChosen, selectedBatch, yearLevelsSelectedBatch, yearLevel;
                return _regeneratorRuntime().wrap(function _callee11$(_context11) {
                  while (1) switch (_context11.prev = _context11.next) {
                    case 0:
                      if (!res.status) {
                        _context11.next = 13;
                        break;
                      }

                      if (this.bypassUserAccess) {
                        _context11.next = 5;
                        break;
                      }

                      _context11.next = 4;
                      return this.authService.filterItemsByUserAccess(res.data);

                    case 4:
                      this.items = _context11.sent;

                    case 5:
                      if (this.yearLevels) {
                        this.items = [];
                        closedYearLevels = this.yearLevels.controls.filter(function (yl) {
                          return yl.value.year_level_is_closed;
                        });
                        closedYearLevelIds = closedYearLevels.map(function (cyl) {
                          return +cyl.value.year_level_id;
                        });
                        res.data.forEach(function (item) {
                          if (closedYearLevelIds.indexOf(+item.year_level_id) === -1) {
                            _this19.items.push(item);
                          }
                        });
                      } // logic ini untuk filter year level berdasarkan batch id yang di pilih
                      // dan mendeteksi year level id mana yang dibuka dan mana yang ditutup
                      // jika year level id ditutup, maka year level id tersebut tidak di tampilkan


                      if (this.batchId && this.batches.length > 0) {
                        batchesChosen = this.batches;

                        if (this.studentIndex !== null) {
                          batchesChosen = this.batches[this.studentIndex];
                        }

                        selectedBatch = batchesChosen.filter(function (batch) {
                          return +batch.batch_id === +_this19.batchId;
                        });
                        yearLevelsSelectedBatch = selectedBatch[0].year_levels;

                        if (yearLevelsSelectedBatch.length > 0) {
                          // jika ada yearLevels, maka filter items dengan yearLevels year_level_id yang sama dan is_closed false
                          // dan year level id yang ditutup tidak di tampilkan
                          this.items = this.items.filter(function (item) {
                            return yearLevelsSelectedBatch.some(function (yl) {
                              return +yl.year_level_id === +item.year_level_id && !yl.is_closed;
                            });
                          });
                        }
                      }

                      if (this.withUnallocated) {
                        this.items.push({
                          year_level_id: -1,
                          year_level_name: 'Unallocated'
                        });
                      } // if (!this.yearLevelId) {
                      //   this.onCheckLocalStorage();
                      // } else {


                      yearLevel = null;

                      if (this.groupByPathway) {
                        yearLevel = this.items.find(function (year_level) {
                          return +year_level.year_level_id === +_this19.yearLevelId;
                        });
                      } else {
                        yearLevel = this.items.find(function (i) {
                          return +i.year_level_id === +_this19.yearLevelId;
                        });
                      }

                      if (yearLevel) {
                        this.selectedItem = yearLevel;
                      } // }


                      _context11.next = 14;
                      break;

                    case 13:
                      this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

                    case 14:
                      this.loading = false;
                      this.ref.detectChanges();

                    case 16:
                    case "end":
                      return _context11.stop();
                  }
                }, _callee11, this);
              }));
            }, function (err) {
              _this18.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this18.loading = false;

              _this18.ref.detectChanges();
            });
          }
        }, {
          key: "onCheckLocalStorage",
          value: function onCheckLocalStorage() {
            if (!this.localStorageName || !this.usingLocalStorage) {
              return;
            }

            var val = this.config.getConfig(this.localStorageName);

            if (!val) {
              return;
            }

            var val_json = JSON.parse(val);
            var yearLevel = null;

            if (this.groupByPathway) {
              yearLevel = this.items.find(function (year_level) {
                return year_level.year_level_id === val_json.year_level_id && year_level.pathway_id === val_json.pathway_id;
              });
            } else {
              yearLevel = this.items.find(function (i) {
                return i.year_level_id === val_json.year_level_id;
              });
            }

            if (yearLevel) {
              this.selectedItem = yearLevel;
            }

            if (!this.selectedItem) {
              this.loading = false;
              this.ref.detectChanges();
            }

            this.onChangeSelected();
            this.loading = false;
            this.ref.detectChanges();
          }
        }, {
          key: "onSaveLocalStorage",
          value: function onSaveLocalStorage() {
            var _this20 = this;

            if (!this.selectedItem || !this.usingLocalStorage) {
              return;
            }

            var yearLevel = this.items.find(function (year_level) {
              return year_level.year_level_id === _this20.selectedItem.year_level_id;
            });

            if (yearLevel) {
              if (this.groupByPathway) {
                this.config.setConfig(this.localStorageName, JSON.stringify({
                  year_level_id: yearLevel.year_level_id,
                  pathway_id: yearLevel.pathway_id
                }));
              } else {
                this.config.setConfig(this.localStorageName, JSON.stringify({
                  year_level_id: yearLevel.year_level_id
                }));
              }
            }
          }
        }, {
          key: "ngOnChanges",
          value: function ngOnChanges(changes) {
            this.selectedItem = null;
            this.items = [];

            if (changes.academicYear || changes.periodId || changes.isAllPeriod || changes.schoolLevelId || changes.schoolLocationId || changes.yearLevelId || changes.isDisabled || changes.isMultiplePeriod || changes.periodIds || changes.batches || changes.batchId) {
              this.getFilteredYearLevels();
            }
          }
        }]);
      }();

      _YearLevelFilteredComponent.ɵfac = function YearLevelFilteredComponent_Factory(t) {
        return new (t || _YearLevelFilteredComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_2__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_5__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_core_utils_config_service__WEBPACK_IMPORTED_MODULE_3__.ConfigService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_4__.AuthService));
      };

      _YearLevelFilteredComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({
        type: _YearLevelFilteredComponent,
        selectors: [["skr-select-year-level-filtered"]],
        viewQuery: function YearLevelFilteredComponent_Query(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵviewQuery"](_c0, 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵviewQuery"](_c1, 5);
          }

          if (rf & 2) {
            var _t;

            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵloadQuery"]()) && (ctx.selectYearLevelFiltered = _t.first);
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵloadQuery"]()) && (ctx.selectYearLevelFilteredGroupByPathway = _t.first);
          }
        },
        inputs: {
          shape: "shape",
          size: "size",
          placeholder: "placeholder",
          all: "all",
          bypassUserAccess: "bypassUserAccess",
          multiple: "multiple",
          isDisabled: "isDisabled",
          isReadOnly: "isReadOnly",
          groupByPathway: "groupByPathway",
          academicYear: "academicYear",
          periodId: "periodId",
          periodIds: "periodIds",
          isAllPeriod: "isAllPeriod",
          isMultiplePeriod: "isMultiplePeriod",
          angkatan: "angkatan",
          schoolLevelId: "schoolLevelId",
          schoolLocationId: "schoolLocationId",
          yearLevelId: "yearLevelId",
          withUnallocated: "withUnallocated",
          usingLocalStorage: "usingLocalStorage",
          setTimer: "setTimer",
          yearLevels: "yearLevels",
          batches: "batches",
          batchId: "batchId",
          studentIndex: "studentIndex"
        },
        outputs: {
          yearLevelChanged: "yearLevelChanged"
        },
        features: [_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵNgOnChangesFeature"]],
        decls: 2,
        vars: 2,
        consts: [[4, "ngIf"], ["bindLabel", "description", 3, "ngModel", "disabled", "readonly", "items", "loading", "multiple", "selectableGroup", "groupBy", "placeholder", "change", "ngModelChange"], ["ng-optgroup-tmp", ""], ["bindLabel", "year_level_name", 3, "ngModel", "disabled", "items", "loading", "multiple", "selectableGroup", "placeholder", "change", "ngModelChange"]],
        template: function YearLevelFilteredComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](0, YearLevelFilteredComponent_ng_container_0_Template, 5, 14, "ng-container", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](1, YearLevelFilteredComponent_ng_container_1_Template, 4, 12, "ng-container", 0);
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx.groupByPathway);

            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx.groupByPathway);
          }
        },
        directives: [_angular_common__WEBPACK_IMPORTED_MODULE_10__.NgIf, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_11__.NgSelectComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgModel, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_11__["ɵg"]],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_12__.TranslatePipe],
        styles: [".ng-select.ng-select-opened[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]{background:#fff;border-color:#b3b3b3 #ccc #d9d9d9}.ng-select.ng-select-opened[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]:hover{box-shadow:none}.ng-select.ng-select-opened[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]   .ng-arrow[_ngcontent-%COMP%]{top:-2px;border-color:transparent transparent #999;border-width:0 5px 5px}.ng-select.ng-select-opened[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]   .ng-arrow[_ngcontent-%COMP%]:hover{border-color:transparent transparent #333}.ng-select.ng-select-opened.ng-select-top[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]{border-top-right-radius:0;border-top-left-radius:0}.ng-select.ng-select-opened.ng-select-right[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]{border-top-right-radius:0;border-bottom-right-radius:0}.ng-select.ng-select-opened.ng-select-bottom[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]{border-bottom-right-radius:0;border-bottom-left-radius:0}.ng-select.ng-select-opened.ng-select-left[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]{border-top-left-radius:0;border-bottom-left-radius:0}.ng-select.ng-select-focused[_ngcontent-%COMP%]:not(.ng-select-opened) > .ng-select-container[_ngcontent-%COMP%]{border-color:#007eff;box-shadow:inset 0 1px 1px rgba(0,0,0,0.075),0 0 0 3px rgba(0,126,255,0.1)}.ng-select.ng-select-disabled[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]{background-color:#f9f9f9}.ng-select[_ngcontent-%COMP%]   .ng-has-value[_ngcontent-%COMP%]   .ng-placeholder[_ngcontent-%COMP%]{display:none}.ng-select[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]{color:#333;background-color:#fff;border-radius:4px;border:1px solid #ccc;min-height:36px;align-items:center}.ng-select[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]:hover{box-shadow:0 1px 0 rgba(0,0,0,0.06)}.ng-select[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]{align-items:center;padding-left:10px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]{padding-right:10px;padding-left:0}.ng-select[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-placeholder[_ngcontent-%COMP%]{color:#999}.ng-select.ng-select-single[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]{height:36px}.ng-select.ng-select-single[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-input[_ngcontent-%COMP%]{top:5px;left:0;padding-left:10px;padding-right:50px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-single[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-input[_ngcontent-%COMP%]{padding-right:10px;padding-left:50px}.ng-select.ng-select-multiple.ng-select-disabled[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]{background-color:#f9f9f9;border:1px solid #e6e6e6}.ng-select.ng-select-multiple.ng-select-disabled[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-label[_ngcontent-%COMP%]{padding:0 5px}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]{padding-top:5px;padding-left:7px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]{padding-right:7px;padding-left:0}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]{font-size:.9em;margin-bottom:5px;color:#333;background-color:#ebf5ff;border-radius:2px;margin-right:5px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]{margin-right:0;margin-left:5px}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value.ng-value-disabled[_ngcontent-%COMP%]{background-color:#f9f9f9}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value.ng-value-disabled[_ngcontent-%COMP%]   .ng-value-label[_ngcontent-%COMP%]{padding-left:5px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value.ng-value-disabled[_ngcontent-%COMP%]   .ng-value-label[_ngcontent-%COMP%]{padding-left:0;padding-right:5px}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-label[_ngcontent-%COMP%]{display:inline-block;padding:1px 5px}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-icon[_ngcontent-%COMP%]{display:inline-block;padding:1px 5px}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-icon[_ngcontent-%COMP%]:hover{background-color:#d1e8ff}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-icon.left[_ngcontent-%COMP%]{border-right:1px solid #b8dbff}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-icon.left[_ngcontent-%COMP%]{border-left:1px solid #b8dbff;border-right:none}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-icon.right[_ngcontent-%COMP%]{border-left:1px solid #b8dbff}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-icon.right[_ngcontent-%COMP%]{border-left:0;border-right:1px solid #b8dbff}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-input[_ngcontent-%COMP%]{padding:0 0 3px 3px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-input[_ngcontent-%COMP%]{padding:0 3px 3px 0}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-input[_ngcontent-%COMP%] > input[_ngcontent-%COMP%]{color:#000}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-placeholder[_ngcontent-%COMP%]{top:5px;padding-bottom:5px;padding-left:3px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-placeholder[_ngcontent-%COMP%]{padding-right:3px;padding-left:0}.ng-select[_ngcontent-%COMP%]   .ng-clear-wrapper[_ngcontent-%COMP%]{color:#999}.ng-select[_ngcontent-%COMP%]   .ng-clear-wrapper[_ngcontent-%COMP%]:hover   .ng-clear[_ngcontent-%COMP%]{color:#D0021B}.ng-select[_ngcontent-%COMP%]   .ng-spinner-zone[_ngcontent-%COMP%]{padding:5px 5px 0 0}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select[_ngcontent-%COMP%]   .ng-spinner-zone[_ngcontent-%COMP%]{padding:5px 0 0 5px}.ng-select[_ngcontent-%COMP%]   .ng-arrow-wrapper[_ngcontent-%COMP%]{width:25px;padding-right:5px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select[_ngcontent-%COMP%]   .ng-arrow-wrapper[_ngcontent-%COMP%]{padding-left:5px;padding-right:0}.ng-select[_ngcontent-%COMP%]   .ng-arrow-wrapper[_ngcontent-%COMP%]:hover   .ng-arrow[_ngcontent-%COMP%]{border-top-color:#666}.ng-select[_ngcontent-%COMP%]   .ng-arrow-wrapper[_ngcontent-%COMP%]   .ng-arrow[_ngcontent-%COMP%]{border-color:#999 transparent transparent;border-style:solid;border-width:5px 5px 2.5px}.ng-dropdown-panel[_ngcontent-%COMP%]{background-color:#fff;border:1px solid #ccc;box-shadow:0 1px 0 rgba(0,0,0,0.06);left:0}.ng-dropdown-panel.ng-select-top[_ngcontent-%COMP%]{bottom:100%;border-top-right-radius:4px;border-top-left-radius:4px;border-bottom-color:#e6e6e6;margin-bottom:-1px}.ng-dropdown-panel.ng-select-top[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]:first-child{border-top-right-radius:4px;border-top-left-radius:4px}.ng-dropdown-panel.ng-select-right[_ngcontent-%COMP%]{left:100%;top:0;border-top-right-radius:4px;border-bottom-right-radius:4px;border-bottom-left-radius:4px;border-bottom-color:#e6e6e6;margin-bottom:-1px}.ng-dropdown-panel.ng-select-right[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]:first-child{border-top-right-radius:4px}.ng-dropdown-panel.ng-select-bottom[_ngcontent-%COMP%]{top:100%;border-bottom-right-radius:4px;border-bottom-left-radius:4px;border-top-color:#e6e6e6;margin-top:-1px}.ng-dropdown-panel.ng-select-bottom[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]:last-child{border-bottom-right-radius:4px;border-bottom-left-radius:4px}.ng-dropdown-panel.ng-select-left[_ngcontent-%COMP%]{left:-100%;top:0;border-top-left-radius:4px;border-bottom-right-radius:4px;border-bottom-left-radius:4px;border-bottom-color:#e6e6e6;margin-bottom:-1px}.ng-dropdown-panel.ng-select-left[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]:first-child{border-top-left-radius:4px}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-header[_ngcontent-%COMP%]{border-bottom:1px solid #ccc;padding:5px 7px}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-footer[_ngcontent-%COMP%]{border-top:1px solid #ccc;padding:5px 7px}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-optgroup[_ngcontent-%COMP%]{user-select:none;padding:8px 10px;font-weight:500;color:rgba(0,0,0,0.54);cursor:pointer}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-optgroup.ng-option-disabled[_ngcontent-%COMP%]{cursor:default}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-optgroup.ng-option-marked[_ngcontent-%COMP%]{background-color:#f5faff}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-optgroup.ng-option-selected[_ngcontent-%COMP%], .ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-optgroup.ng-option-selected.ng-option-marked[_ngcontent-%COMP%]{background-color:#ebf5ff;font-weight:600}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]{background-color:#fff;color:rgba(0,0,0,0.87);padding:8px 10px}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-selected[_ngcontent-%COMP%], .ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-selected.ng-option-marked[_ngcontent-%COMP%]{color:#333;background-color:#ebf5ff}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-selected[_ngcontent-%COMP%]   .ng-option-label[_ngcontent-%COMP%], .ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-selected.ng-option-marked[_ngcontent-%COMP%]   .ng-option-label[_ngcontent-%COMP%]{font-weight:600}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-marked[_ngcontent-%COMP%]{background-color:#f5faff;color:#333}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-disabled[_ngcontent-%COMP%]{color:#ccc}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-child[_ngcontent-%COMP%]{padding-left:22px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-child[_ngcontent-%COMP%]{padding-right:22px;padding-left:0}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]   .ng-tag-label[_ngcontent-%COMP%]{font-size:80%;font-weight:400;padding-right:5px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]   .ng-tag-label[_ngcontent-%COMP%]{padding-left:5px;padding-right:0}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-dropdown-panel[_ngcontent-%COMP%]{direction:rtl;text-align:right}  .ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    80794:
    /*!****************************************************************************************************!*\
      !*** ./src/app/@theme/components/select-options/year-level-filtered/year-level-filtered.module.ts ***!
      \****************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "YearLevelFilteredModule": function YearLevelFilteredModule() {
          return (
            /* binding */
            _YearLevelFilteredModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _year_level_filtered_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./year-level-filtered.component */
      23183);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @ng-select/ng-select */
      21499);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var _YearLevelFilteredModule = /*#__PURE__*/_createClass(function _YearLevelFilteredModule() {
        _classCallCheck(this, _YearLevelFilteredModule);
      });

      _YearLevelFilteredModule.ɵfac = function YearLevelFilteredModule_Factory(t) {
        return new (t || _YearLevelFilteredModule)();
      };

      _YearLevelFilteredModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({
        type: _YearLevelFilteredModule
      });
      _YearLevelFilteredModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({
        imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormsModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_4__.NbSelectModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_4__.NbLayoutModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_4__.NbCardModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_4__.NbSpinnerModule, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_6__.NgSelectModule]]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](_YearLevelFilteredModule, {
          declarations: [_year_level_filtered_component__WEBPACK_IMPORTED_MODULE_0__.YearLevelFilteredComponent],
          imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormsModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_4__.NbSelectModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_4__.NbLayoutModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_4__.NbCardModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_4__.NbSpinnerModule, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_6__.NgSelectModule],
          exports: [_year_level_filtered_component__WEBPACK_IMPORTED_MODULE_0__.YearLevelFilteredComponent]
        });
      })();
      /***/

    },

    /***/
    19004:
    /*!*************************************************************************************!*\
      !*** ./src/app/@theme/components/select-options/year-level/year-level.component.ts ***!
      \*************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "YearLevelComponent": function YearLevelComponent() {
          return (
            /* binding */
            _YearLevelComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../@core/data/code */
      93605);
      /* harmony import */


      var _core_api_academic_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../../../@core/api/academic.service */
      99013);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @ng-select/ng-select */
      21499);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);

      function YearLevelComponent_ng_template_3_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](0);
        }

        if (rf & 2) {
          var item_r1 = ctx.item;

          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", item_r1.year_level_name || "Unnamed group", " ");
        }
      }

      var _YearLevelComponent = /*#__PURE__*/function () {
        function _YearLevelComponent(academicService, toastr, ref) {
          _classCallCheck(this, _YearLevelComponent);

          this.academicService = academicService;
          this.toastr = toastr;
          this.ref = ref;
          this.all = false;
          this.placeholder = 'Select Year Level';
          this.shape = 'Rectangle';
          this.size = 'medium';
          this.multiple = false;
          this.isDisabled = false;
          this.academic_year = null;
          this.period_id = null;
          this.angkatan = null;
          this.school_level_id = null;
          this.school_location_id = null;
          this.year_level_id = null;
          this.yearLevelChanged = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
          this.subscriber = null;
          this.loading = false;
          this.selectedItem = null;
          this.items = null;
          this.text = false;
        }

        return _createClass(_YearLevelComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.getYearLevels();
          }
        }, {
          key: "ngOnChanges",
          value: function ngOnChanges(changes) {
            this.selectedItem = null;
            this.items = [];

            if (changes.isDisabled || changes.academic_year || changes.period_id || changes.angkatan || changes.school_level_id || changes.school_location_id || changes.year_level_id) {
              this.getYearLevels();
            }
          }
        }, {
          key: "onChangeSelected",
          value: function onChangeSelected(item) {
            this.selectedItem = item;
            this.yearLevelChanged.emit(item);
          }
        }, {
          key: "getYearLevels",
          value: function getYearLevels() {
            var _this21 = this;

            if (this.subscriber) {
              this.subscriber.unsubscribe();
            }

            this.loading = true;
            this.subscriber = this.academicService.getYearLevels().subscribe(function (res) {
              if (res.status) {
                _this21.items = res.data.slice();

                if (_this21.year_level_id) {
                  _this21.selectedItem = _this21.items.find(function (t) {
                    return t.year_level_id === _this21.year_level_id;
                  });

                  _this21.yearLevelChanged.emit(_this21.selectedItem);
                }
              } else {
                _this21.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this21.loading = false;

              _this21.ref.detectChanges();
            }, function (err) {
              _this21.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this21.loading = false;

              _this21.ref.detectChanges();
            });
          }
        }]);
      }();

      _YearLevelComponent.ɵfac = function YearLevelComponent_Factory(t) {
        return new (t || _YearLevelComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_core_api_academic_service__WEBPACK_IMPORTED_MODULE_1__.AcademicService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_2__.ChangeDetectorRef));
      };

      _YearLevelComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
        type: _YearLevelComponent,
        selectors: [["skr-select-year-level"]],
        inputs: {
          all: "all",
          placeholder: "placeholder",
          shape: "shape",
          size: "size",
          multiple: "multiple",
          isDisabled: "isDisabled",
          academic_year: "academic_year",
          period_id: "period_id",
          angkatan: "angkatan",
          school_level_id: "school_level_id",
          school_location_id: "school_location_id",
          year_level_id: "year_level_id"
        },
        outputs: {
          yearLevelChanged: "yearLevelChanged"
        },
        features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵNgOnChangesFeature"]],
        decls: 4,
        vars: 11,
        consts: [["bindLabel", "year_level_name", 3, "items", "placeholder", "multiple", "ngModel", "loading", "disabled", "ngModelChange", "change"]],
        template: function YearLevelComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ng-select", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function YearLevelComponent_Template_ng_select_ngModelChange_0_listener($event) {
              return ctx.selectedItem = $event;
            })("change", function YearLevelComponent_Template_ng_select_change_0_listener($event) {
              return ctx.onChangeSelected($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](1, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](2, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](3, YearLevelComponent_ng_template_3_Template, 1, 1, "ng-template");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpropertyInterpolate2"]("placeholder", "", ctx.all ? "All" : _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](1, 7, "Select"), " ", ctx.text == true ? "Year Level" : _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](2, 9, "Year Level"), "");

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("items", ctx.items)("multiple", ctx.multiple)("ngModel", ctx.selectedItem)("loading", ctx.loading)("disabled", ctx.isDisabled);
          }
        },
        directives: [_ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__.NgSelectComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgModel],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_6__.TranslatePipe],
        styles: [".ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    19885:
    /*!**********************************************************************************!*\
      !*** ./src/app/@theme/components/select-options/year-level/year-level.module.ts ***!
      \**********************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "YearLevelModule": function YearLevelModule() {
          return (
            /* binding */
            _YearLevelModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _year_level_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./year-level.component */
      19004);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @ng-select/ng-select */
      21499);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var _YearLevelModule = /*#__PURE__*/_createClass(function _YearLevelModule() {
        _classCallCheck(this, _YearLevelModule);
      });

      _YearLevelModule.ɵfac = function YearLevelModule_Factory(t) {
        return new (t || _YearLevelModule)();
      };

      _YearLevelModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({
        type: _YearLevelModule
      });
      _YearLevelModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({
        imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbSelectModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbLayoutModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbCardModule, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__.NgSelectModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule]]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](_YearLevelModule, {
          declarations: [_year_level_component__WEBPACK_IMPORTED_MODULE_0__.YearLevelComponent],
          imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbSelectModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbLayoutModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbCardModule, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__.NgSelectModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule],
          exports: [_year_level_component__WEBPACK_IMPORTED_MODULE_0__.YearLevelComponent]
        });
      })();
      /***/

    }
  }]);
})();