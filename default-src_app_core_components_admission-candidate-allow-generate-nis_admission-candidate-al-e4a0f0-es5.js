(function () {
  function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }

  function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }

  function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }

  function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }

  function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }

  function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == typeof h && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(typeof e + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }

  function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }

  function _possibleConstructorReturn(t, e) { if (e && ("object" == typeof e || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }

  function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }

  function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }

  function _get() { return _get = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function (e, t, r) { var p = _superPropBase(e, t); if (p) { var n = Object.getOwnPropertyDescriptor(p, t); return n.get ? n.get.call(arguments.length < 3 ? e : r) : n.value; } }, _get.apply(null, arguments); }

  function _superPropBase(t, o) { for (; !{}.hasOwnProperty.call(t, o) && null !== (t = _getPrototypeOf(t));); return t; }

  function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }

  function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }

  function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }

  function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }

  function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }

  function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }

  function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }

  function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }

  function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }

  function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }

  function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }

  function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }

  function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }

  function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }

  (self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["default-src_app_core_components_admission-candidate-allow-generate-nis_admission-candidate-al-e4a0f0"], {
    /***/
    1039:
    /*!*******************************************************!*\
      !*** ./node_modules/rxjs-compat/add/observable/of.js ***!
      \*******************************************************/

    /***/
    function _(__unused_webpack_module, exports, __webpack_require__) {
      "use strict";

      Object.defineProperty(exports, "__esModule", {
        value: true
      });

      var rxjs_1 = __webpack_require__(
      /*! rxjs */
      29803);

      rxjs_1.Observable.of = rxjs_1.of; //# sourceMappingURL=of.js.map

      /***/
    },

    /***/
    29803:
    /*!*********************************************!*\
      !*** ./node_modules/rxjs/_esm2015/index.js ***!
      \*********************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "Observable": function Observable() {
          return (
            /* reexport safe */
            _internal_Observable__WEBPACK_IMPORTED_MODULE_0__.Observable
          );
        },

        /* harmony export */
        "ConnectableObservable": function ConnectableObservable() {
          return (
            /* reexport safe */
            _internal_observable_ConnectableObservable__WEBPACK_IMPORTED_MODULE_1__.ConnectableObservable
          );
        },

        /* harmony export */
        "GroupedObservable": function GroupedObservable() {
          return (
            /* reexport safe */
            _internal_operators_groupBy__WEBPACK_IMPORTED_MODULE_2__.GroupedObservable
          );
        },

        /* harmony export */
        "observable": function observable() {
          return (
            /* reexport safe */
            _internal_symbol_observable__WEBPACK_IMPORTED_MODULE_3__.observable
          );
        },

        /* harmony export */
        "Subject": function Subject() {
          return (
            /* reexport safe */
            _internal_Subject__WEBPACK_IMPORTED_MODULE_4__.Subject
          );
        },

        /* harmony export */
        "BehaviorSubject": function BehaviorSubject() {
          return (
            /* reexport safe */
            _internal_BehaviorSubject__WEBPACK_IMPORTED_MODULE_5__.BehaviorSubject
          );
        },

        /* harmony export */
        "ReplaySubject": function ReplaySubject() {
          return (
            /* reexport safe */
            _internal_ReplaySubject__WEBPACK_IMPORTED_MODULE_6__.ReplaySubject
          );
        },

        /* harmony export */
        "AsyncSubject": function AsyncSubject() {
          return (
            /* reexport safe */
            _internal_AsyncSubject__WEBPACK_IMPORTED_MODULE_7__.AsyncSubject
          );
        },

        /* harmony export */
        "asap": function asap() {
          return (
            /* reexport safe */
            _internal_scheduler_asap__WEBPACK_IMPORTED_MODULE_8__.asap
          );
        },

        /* harmony export */
        "asapScheduler": function asapScheduler() {
          return (
            /* reexport safe */
            _internal_scheduler_asap__WEBPACK_IMPORTED_MODULE_8__.asapScheduler
          );
        },

        /* harmony export */
        "async": function async() {
          return (
            /* reexport safe */
            _internal_scheduler_async__WEBPACK_IMPORTED_MODULE_9__.async
          );
        },

        /* harmony export */
        "asyncScheduler": function asyncScheduler() {
          return (
            /* reexport safe */
            _internal_scheduler_async__WEBPACK_IMPORTED_MODULE_9__.asyncScheduler
          );
        },

        /* harmony export */
        "queue": function queue() {
          return (
            /* reexport safe */
            _internal_scheduler_queue__WEBPACK_IMPORTED_MODULE_10__.queue
          );
        },

        /* harmony export */
        "queueScheduler": function queueScheduler() {
          return (
            /* reexport safe */
            _internal_scheduler_queue__WEBPACK_IMPORTED_MODULE_10__.queueScheduler
          );
        },

        /* harmony export */
        "animationFrame": function animationFrame() {
          return (
            /* reexport safe */
            _internal_scheduler_animationFrame__WEBPACK_IMPORTED_MODULE_11__.animationFrame
          );
        },

        /* harmony export */
        "animationFrameScheduler": function animationFrameScheduler() {
          return (
            /* reexport safe */
            _internal_scheduler_animationFrame__WEBPACK_IMPORTED_MODULE_11__.animationFrameScheduler
          );
        },

        /* harmony export */
        "VirtualTimeScheduler": function VirtualTimeScheduler() {
          return (
            /* reexport safe */
            _internal_scheduler_VirtualTimeScheduler__WEBPACK_IMPORTED_MODULE_12__.VirtualTimeScheduler
          );
        },

        /* harmony export */
        "VirtualAction": function VirtualAction() {
          return (
            /* reexport safe */
            _internal_scheduler_VirtualTimeScheduler__WEBPACK_IMPORTED_MODULE_12__.VirtualAction
          );
        },

        /* harmony export */
        "Scheduler": function Scheduler() {
          return (
            /* reexport safe */
            _internal_Scheduler__WEBPACK_IMPORTED_MODULE_13__.Scheduler
          );
        },

        /* harmony export */
        "Subscription": function Subscription() {
          return (
            /* reexport safe */
            _internal_Subscription__WEBPACK_IMPORTED_MODULE_14__.Subscription
          );
        },

        /* harmony export */
        "Subscriber": function Subscriber() {
          return (
            /* reexport safe */
            _internal_Subscriber__WEBPACK_IMPORTED_MODULE_15__.Subscriber
          );
        },

        /* harmony export */
        "Notification": function Notification() {
          return (
            /* reexport safe */
            _internal_Notification__WEBPACK_IMPORTED_MODULE_16__.Notification
          );
        },

        /* harmony export */
        "NotificationKind": function NotificationKind() {
          return (
            /* reexport safe */
            _internal_Notification__WEBPACK_IMPORTED_MODULE_16__.NotificationKind
          );
        },

        /* harmony export */
        "pipe": function pipe() {
          return (
            /* reexport safe */
            _internal_util_pipe__WEBPACK_IMPORTED_MODULE_17__.pipe
          );
        },

        /* harmony export */
        "noop": function noop() {
          return (
            /* reexport safe */
            _internal_util_noop__WEBPACK_IMPORTED_MODULE_18__.noop
          );
        },

        /* harmony export */
        "identity": function identity() {
          return (
            /* reexport safe */
            _internal_util_identity__WEBPACK_IMPORTED_MODULE_19__.identity
          );
        },

        /* harmony export */
        "isObservable": function isObservable() {
          return (
            /* reexport safe */
            _internal_util_isObservable__WEBPACK_IMPORTED_MODULE_20__.isObservable
          );
        },

        /* harmony export */
        "ArgumentOutOfRangeError": function ArgumentOutOfRangeError() {
          return (
            /* reexport safe */
            _internal_util_ArgumentOutOfRangeError__WEBPACK_IMPORTED_MODULE_21__.ArgumentOutOfRangeError
          );
        },

        /* harmony export */
        "EmptyError": function EmptyError() {
          return (
            /* reexport safe */
            _internal_util_EmptyError__WEBPACK_IMPORTED_MODULE_22__.EmptyError
          );
        },

        /* harmony export */
        "ObjectUnsubscribedError": function ObjectUnsubscribedError() {
          return (
            /* reexport safe */
            _internal_util_ObjectUnsubscribedError__WEBPACK_IMPORTED_MODULE_23__.ObjectUnsubscribedError
          );
        },

        /* harmony export */
        "UnsubscriptionError": function UnsubscriptionError() {
          return (
            /* reexport safe */
            _internal_util_UnsubscriptionError__WEBPACK_IMPORTED_MODULE_24__.UnsubscriptionError
          );
        },

        /* harmony export */
        "TimeoutError": function TimeoutError() {
          return (
            /* reexport safe */
            _internal_util_TimeoutError__WEBPACK_IMPORTED_MODULE_25__.TimeoutError
          );
        },

        /* harmony export */
        "bindCallback": function bindCallback() {
          return (
            /* reexport safe */
            _internal_observable_bindCallback__WEBPACK_IMPORTED_MODULE_26__.bindCallback
          );
        },

        /* harmony export */
        "bindNodeCallback": function bindNodeCallback() {
          return (
            /* reexport safe */
            _internal_observable_bindNodeCallback__WEBPACK_IMPORTED_MODULE_27__.bindNodeCallback
          );
        },

        /* harmony export */
        "combineLatest": function combineLatest() {
          return (
            /* reexport safe */
            _internal_observable_combineLatest__WEBPACK_IMPORTED_MODULE_28__.combineLatest
          );
        },

        /* harmony export */
        "concat": function concat() {
          return (
            /* reexport safe */
            _internal_observable_concat__WEBPACK_IMPORTED_MODULE_29__.concat
          );
        },

        /* harmony export */
        "defer": function defer() {
          return (
            /* reexport safe */
            _internal_observable_defer__WEBPACK_IMPORTED_MODULE_30__.defer
          );
        },

        /* harmony export */
        "empty": function empty() {
          return (
            /* reexport safe */
            _internal_observable_empty__WEBPACK_IMPORTED_MODULE_31__.empty
          );
        },

        /* harmony export */
        "forkJoin": function forkJoin() {
          return (
            /* reexport safe */
            _internal_observable_forkJoin__WEBPACK_IMPORTED_MODULE_32__.forkJoin
          );
        },

        /* harmony export */
        "from": function from() {
          return (
            /* reexport safe */
            _internal_observable_from__WEBPACK_IMPORTED_MODULE_33__.from
          );
        },

        /* harmony export */
        "fromEvent": function fromEvent() {
          return (
            /* reexport safe */
            _internal_observable_fromEvent__WEBPACK_IMPORTED_MODULE_34__.fromEvent
          );
        },

        /* harmony export */
        "fromEventPattern": function fromEventPattern() {
          return (
            /* reexport safe */
            _internal_observable_fromEventPattern__WEBPACK_IMPORTED_MODULE_35__.fromEventPattern
          );
        },

        /* harmony export */
        "generate": function generate() {
          return (
            /* reexport safe */
            _internal_observable_generate__WEBPACK_IMPORTED_MODULE_36__.generate
          );
        },

        /* harmony export */
        "iif": function iif() {
          return (
            /* reexport safe */
            _internal_observable_iif__WEBPACK_IMPORTED_MODULE_37__.iif
          );
        },

        /* harmony export */
        "interval": function interval() {
          return (
            /* reexport safe */
            _internal_observable_interval__WEBPACK_IMPORTED_MODULE_38__.interval
          );
        },

        /* harmony export */
        "merge": function merge() {
          return (
            /* reexport safe */
            _internal_observable_merge__WEBPACK_IMPORTED_MODULE_39__.merge
          );
        },

        /* harmony export */
        "never": function never() {
          return (
            /* reexport safe */
            _internal_observable_never__WEBPACK_IMPORTED_MODULE_40__.never
          );
        },

        /* harmony export */
        "of": function of() {
          return (
            /* reexport safe */
            _internal_observable_of__WEBPACK_IMPORTED_MODULE_41__.of
          );
        },

        /* harmony export */
        "onErrorResumeNext": function onErrorResumeNext() {
          return (
            /* reexport safe */
            _internal_observable_onErrorResumeNext__WEBPACK_IMPORTED_MODULE_42__.onErrorResumeNext
          );
        },

        /* harmony export */
        "pairs": function pairs() {
          return (
            /* reexport safe */
            _internal_observable_pairs__WEBPACK_IMPORTED_MODULE_43__.pairs
          );
        },

        /* harmony export */
        "partition": function partition() {
          return (
            /* reexport safe */
            _internal_observable_partition__WEBPACK_IMPORTED_MODULE_44__.partition
          );
        },

        /* harmony export */
        "race": function race() {
          return (
            /* reexport safe */
            _internal_observable_race__WEBPACK_IMPORTED_MODULE_45__.race
          );
        },

        /* harmony export */
        "range": function range() {
          return (
            /* reexport safe */
            _internal_observable_range__WEBPACK_IMPORTED_MODULE_46__.range
          );
        },

        /* harmony export */
        "throwError": function throwError() {
          return (
            /* reexport safe */
            _internal_observable_throwError__WEBPACK_IMPORTED_MODULE_47__.throwError
          );
        },

        /* harmony export */
        "timer": function timer() {
          return (
            /* reexport safe */
            _internal_observable_timer__WEBPACK_IMPORTED_MODULE_48__.timer
          );
        },

        /* harmony export */
        "using": function using() {
          return (
            /* reexport safe */
            _internal_observable_using__WEBPACK_IMPORTED_MODULE_49__.using
          );
        },

        /* harmony export */
        "zip": function zip() {
          return (
            /* reexport safe */
            _internal_observable_zip__WEBPACK_IMPORTED_MODULE_50__.zip
          );
        },

        /* harmony export */
        "scheduled": function scheduled() {
          return (
            /* reexport safe */
            _internal_scheduled_scheduled__WEBPACK_IMPORTED_MODULE_51__.scheduled
          );
        },

        /* harmony export */
        "EMPTY": function EMPTY() {
          return (
            /* reexport safe */
            _internal_observable_empty__WEBPACK_IMPORTED_MODULE_31__.EMPTY
          );
        },

        /* harmony export */
        "NEVER": function NEVER() {
          return (
            /* reexport safe */
            _internal_observable_never__WEBPACK_IMPORTED_MODULE_40__.NEVER
          );
        },

        /* harmony export */
        "config": function config() {
          return (
            /* reexport safe */
            _internal_config__WEBPACK_IMPORTED_MODULE_52__.config
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _internal_Observable__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./internal/Observable */
      85087);
      /* harmony import */


      var _internal_observable_ConnectableObservable__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ./internal/observable/ConnectableObservable */
      30955);
      /* harmony import */


      var _internal_operators_groupBy__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./internal/operators/groupBy */
      86484);
      /* harmony import */


      var _internal_symbol_observable__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ./internal/symbol/observable */
      27631);
      /* harmony import */


      var _internal_Subject__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ./internal/Subject */
      6006);
      /* harmony import */


      var _internal_BehaviorSubject__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ./internal/BehaviorSubject */
      29923);
      /* harmony import */


      var _internal_ReplaySubject__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ./internal/ReplaySubject */
      36983);
      /* harmony import */


      var _internal_AsyncSubject__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ./internal/AsyncSubject */
      32700);
      /* harmony import */


      var _internal_scheduler_asap__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! ./internal/scheduler/asap */
      52743);
      /* harmony import */


      var _internal_scheduler_async__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! ./internal/scheduler/async */
      98846);
      /* harmony import */


      var _internal_scheduler_queue__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! ./internal/scheduler/queue */
      56224);
      /* harmony import */


      var _internal_scheduler_animationFrame__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! ./internal/scheduler/animationFrame */
      20463);
      /* harmony import */


      var _internal_scheduler_VirtualTimeScheduler__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! ./internal/scheduler/VirtualTimeScheduler */
      62585);
      /* harmony import */


      var _internal_Scheduler__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! ./internal/Scheduler */
      7870);
      /* harmony import */


      var _internal_Subscription__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! ./internal/Subscription */
      88984);
      /* harmony import */


      var _internal_Subscriber__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
      /*! ./internal/Subscriber */
      28744);
      /* harmony import */


      var _internal_Notification__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(
      /*! ./internal/Notification */
      33585);
      /* harmony import */


      var _internal_util_pipe__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(
      /*! ./internal/util/pipe */
      76283);
      /* harmony import */


      var _internal_util_noop__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(
      /*! ./internal/util/noop */
      11859);
      /* harmony import */


      var _internal_util_identity__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(
      /*! ./internal/util/identity */
      37846);
      /* harmony import */


      var _internal_util_isObservable__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(
      /*! ./internal/util/isObservable */
      15648);
      /* harmony import */


      var _internal_util_ArgumentOutOfRangeError__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(
      /*! ./internal/util/ArgumentOutOfRangeError */
      49862);
      /* harmony import */


      var _internal_util_EmptyError__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(
      /*! ./internal/util/EmptyError */
      46507);
      /* harmony import */


      var _internal_util_ObjectUnsubscribedError__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(
      /*! ./internal/util/ObjectUnsubscribedError */
      67078);
      /* harmony import */


      var _internal_util_UnsubscriptionError__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(
      /*! ./internal/util/UnsubscriptionError */
      3439);
      /* harmony import */


      var _internal_util_TimeoutError__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(
      /*! ./internal/util/TimeoutError */
      59490);
      /* harmony import */


      var _internal_observable_bindCallback__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(
      /*! ./internal/observable/bindCallback */
      77327);
      /* harmony import */


      var _internal_observable_bindNodeCallback__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(
      /*! ./internal/observable/bindNodeCallback */
      40281);
      /* harmony import */


      var _internal_observable_combineLatest__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(
      /*! ./internal/observable/combineLatest */
      86905);
      /* harmony import */


      var _internal_observable_concat__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(
      /*! ./internal/observable/concat */
      7529);
      /* harmony import */


      var _internal_observable_defer__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(
      /*! ./internal/observable/defer */
      59765);
      /* harmony import */


      var _internal_observable_empty__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(
      /*! ./internal/observable/empty */
      23974);
      /* harmony import */


      var _internal_observable_forkJoin__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(
      /*! ./internal/observable/forkJoin */
      90714);
      /* harmony import */


      var _internal_observable_from__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(
      /*! ./internal/observable/from */
      58538);
      /* harmony import */


      var _internal_observable_fromEvent__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(
      /*! ./internal/observable/fromEvent */
      54958);
      /* harmony import */


      var _internal_observable_fromEventPattern__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(
      /*! ./internal/observable/fromEventPattern */
      67537);
      /* harmony import */


      var _internal_observable_generate__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(
      /*! ./internal/observable/generate */
      36286);
      /* harmony import */


      var _internal_observable_iif__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(
      /*! ./internal/observable/iif */
      78376);
      /* harmony import */


      var _internal_observable_interval__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(
      /*! ./internal/observable/interval */
      73744);
      /* harmony import */


      var _internal_observable_merge__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(
      /*! ./internal/observable/merge */
      30636);
      /* harmony import */


      var _internal_observable_never__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(
      /*! ./internal/observable/never */
      20279);
      /* harmony import */


      var _internal_observable_of__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(
      /*! ./internal/observable/of */
      267);
      /* harmony import */


      var _internal_observable_onErrorResumeNext__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(
      /*! ./internal/observable/onErrorResumeNext */
      40847);
      /* harmony import */


      var _internal_observable_pairs__WEBPACK_IMPORTED_MODULE_43__ = __webpack_require__(
      /*! ./internal/observable/pairs */
      52590);
      /* harmony import */


      var _internal_observable_partition__WEBPACK_IMPORTED_MODULE_44__ = __webpack_require__(
      /*! ./internal/observable/partition */
      29514);
      /* harmony import */


      var _internal_observable_race__WEBPACK_IMPORTED_MODULE_45__ = __webpack_require__(
      /*! ./internal/observable/race */
      19994);
      /* harmony import */


      var _internal_observable_range__WEBPACK_IMPORTED_MODULE_46__ = __webpack_require__(
      /*! ./internal/observable/range */
      3985);
      /* harmony import */


      var _internal_observable_throwError__WEBPACK_IMPORTED_MODULE_47__ = __webpack_require__(
      /*! ./internal/observable/throwError */
      7535);
      /* harmony import */


      var _internal_observable_timer__WEBPACK_IMPORTED_MODULE_48__ = __webpack_require__(
      /*! ./internal/observable/timer */
      49688);
      /* harmony import */


      var _internal_observable_using__WEBPACK_IMPORTED_MODULE_49__ = __webpack_require__(
      /*! ./internal/observable/using */
      81254);
      /* harmony import */


      var _internal_observable_zip__WEBPACK_IMPORTED_MODULE_50__ = __webpack_require__(
      /*! ./internal/observable/zip */
      99142);
      /* harmony import */


      var _internal_scheduled_scheduled__WEBPACK_IMPORTED_MODULE_51__ = __webpack_require__(
      /*! ./internal/scheduled/scheduled */
      80383);
      /* harmony import */


      var _internal_config__WEBPACK_IMPORTED_MODULE_52__ = __webpack_require__(
      /*! ./internal/config */
      16633); //# sourceMappingURL=index.js.map

      /***/

    },

    /***/
    77327:
    /*!************************************************************************!*\
      !*** ./node_modules/rxjs/_esm2015/internal/observable/bindCallback.js ***!
      \************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "bindCallback": function bindCallback() {
          return (
            /* binding */
            _bindCallback
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _Observable__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../Observable */
      85087);
      /* harmony import */


      var _AsyncSubject__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../AsyncSubject */
      32700);
      /* harmony import */


      var _operators_map__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../operators/map */
      88561);
      /* harmony import */


      var _util_canReportError__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../util/canReportError */
      82115);
      /* harmony import */


      var _util_isArray__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../util/isArray */
      69622);
      /* harmony import */


      var _util_isScheduler__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../util/isScheduler */
      97204);

      function _bindCallback(callbackFunc, resultSelector, scheduler) {
        if (resultSelector) {
          if ((0, _util_isScheduler__WEBPACK_IMPORTED_MODULE_0__.isScheduler)(resultSelector)) {
            scheduler = resultSelector;
          } else {
            return function () {
              return _bindCallback(callbackFunc, scheduler).apply(void 0, arguments).pipe((0, _operators_map__WEBPACK_IMPORTED_MODULE_1__.map)(function (args) {
                return (0, _util_isArray__WEBPACK_IMPORTED_MODULE_2__.isArray)(args) ? resultSelector.apply(void 0, _toConsumableArray(args)) : resultSelector(args);
              }));
            };
          }
        }

        return function () {
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }

          var context = this;
          var subject;
          var params = {
            context: context,
            subject: subject,
            callbackFunc: callbackFunc,
            scheduler: scheduler
          };
          return new _Observable__WEBPACK_IMPORTED_MODULE_3__.Observable(function (subscriber) {
            if (!scheduler) {
              if (!subject) {
                subject = new _AsyncSubject__WEBPACK_IMPORTED_MODULE_4__.AsyncSubject();

                var handler = function handler() {
                  for (var _len2 = arguments.length, innerArgs = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
                    innerArgs[_key2] = arguments[_key2];
                  }

                  subject.next(innerArgs.length <= 1 ? innerArgs[0] : innerArgs);
                  subject.complete();
                };

                try {
                  callbackFunc.apply(context, [].concat(args, [handler]));
                } catch (err) {
                  if ((0, _util_canReportError__WEBPACK_IMPORTED_MODULE_5__.canReportError)(subject)) {
                    subject.error(err);
                  } else {
                    console.warn(err);
                  }
                }
              }

              return subject.subscribe(subscriber);
            } else {
              var state = {
                args: args,
                subscriber: subscriber,
                params: params
              };
              return scheduler.schedule(dispatch, 0, state);
            }
          });
        };
      }

      function dispatch(state) {
        var _this = this;

        var self = this;
        var args = state.args,
            subscriber = state.subscriber,
            params = state.params;
        var callbackFunc = params.callbackFunc,
            context = params.context,
            scheduler = params.scheduler;
        var subject = params.subject;

        if (!subject) {
          subject = params.subject = new _AsyncSubject__WEBPACK_IMPORTED_MODULE_4__.AsyncSubject();

          var handler = function handler() {
            for (var _len3 = arguments.length, innerArgs = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
              innerArgs[_key3] = arguments[_key3];
            }

            var value = innerArgs.length <= 1 ? innerArgs[0] : innerArgs;

            _this.add(scheduler.schedule(dispatchNext, 0, {
              value: value,
              subject: subject
            }));
          };

          try {
            callbackFunc.apply(context, [].concat(_toConsumableArray(args), [handler]));
          } catch (err) {
            subject.error(err);
          }
        }

        this.add(subject.subscribe(subscriber));
      }

      function dispatchNext(state) {
        var value = state.value,
            subject = state.subject;
        subject.next(value);
        subject.complete();
      }

      function dispatchError(state) {
        var err = state.err,
            subject = state.subject;
        subject.error(err);
      } //# sourceMappingURL=bindCallback.js.map

      /***/

    },

    /***/
    40281:
    /*!****************************************************************************!*\
      !*** ./node_modules/rxjs/_esm2015/internal/observable/bindNodeCallback.js ***!
      \****************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "bindNodeCallback": function bindNodeCallback() {
          return (
            /* binding */
            _bindNodeCallback
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _Observable__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../Observable */
      85087);
      /* harmony import */


      var _AsyncSubject__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../AsyncSubject */
      32700);
      /* harmony import */


      var _operators_map__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../operators/map */
      88561);
      /* harmony import */


      var _util_canReportError__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../util/canReportError */
      82115);
      /* harmony import */


      var _util_isScheduler__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../util/isScheduler */
      97204);
      /* harmony import */


      var _util_isArray__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../util/isArray */
      69622);

      function _bindNodeCallback(callbackFunc, resultSelector, scheduler) {
        if (resultSelector) {
          if ((0, _util_isScheduler__WEBPACK_IMPORTED_MODULE_0__.isScheduler)(resultSelector)) {
            scheduler = resultSelector;
          } else {
            return function () {
              return _bindNodeCallback(callbackFunc, scheduler).apply(void 0, arguments).pipe((0, _operators_map__WEBPACK_IMPORTED_MODULE_1__.map)(function (args) {
                return (0, _util_isArray__WEBPACK_IMPORTED_MODULE_2__.isArray)(args) ? resultSelector.apply(void 0, _toConsumableArray(args)) : resultSelector(args);
              }));
            };
          }
        }

        return function () {
          for (var _len4 = arguments.length, args = new Array(_len4), _key4 = 0; _key4 < _len4; _key4++) {
            args[_key4] = arguments[_key4];
          }

          var params = {
            subject: undefined,
            args: args,
            callbackFunc: callbackFunc,
            scheduler: scheduler,
            context: this
          };
          return new _Observable__WEBPACK_IMPORTED_MODULE_3__.Observable(function (subscriber) {
            var context = params.context;
            var subject = params.subject;

            if (!scheduler) {
              if (!subject) {
                subject = params.subject = new _AsyncSubject__WEBPACK_IMPORTED_MODULE_4__.AsyncSubject();

                var handler = function handler() {
                  for (var _len5 = arguments.length, innerArgs = new Array(_len5), _key5 = 0; _key5 < _len5; _key5++) {
                    innerArgs[_key5] = arguments[_key5];
                  }

                  var err = innerArgs.shift();

                  if (err) {
                    subject.error(err);
                    return;
                  }

                  subject.next(innerArgs.length <= 1 ? innerArgs[0] : innerArgs);
                  subject.complete();
                };

                try {
                  callbackFunc.apply(context, [].concat(args, [handler]));
                } catch (err) {
                  if ((0, _util_canReportError__WEBPACK_IMPORTED_MODULE_5__.canReportError)(subject)) {
                    subject.error(err);
                  } else {
                    console.warn(err);
                  }
                }
              }

              return subject.subscribe(subscriber);
            } else {
              return scheduler.schedule(dispatch, 0, {
                params: params,
                subscriber: subscriber,
                context: context
              });
            }
          });
        };
      }

      function dispatch(state) {
        var _this2 = this;

        var params = state.params,
            subscriber = state.subscriber,
            context = state.context;
        var callbackFunc = params.callbackFunc,
            args = params.args,
            scheduler = params.scheduler;
        var subject = params.subject;

        if (!subject) {
          subject = params.subject = new _AsyncSubject__WEBPACK_IMPORTED_MODULE_4__.AsyncSubject();

          var handler = function handler() {
            for (var _len6 = arguments.length, innerArgs = new Array(_len6), _key6 = 0; _key6 < _len6; _key6++) {
              innerArgs[_key6] = arguments[_key6];
            }

            var err = innerArgs.shift();

            if (err) {
              _this2.add(scheduler.schedule(dispatchError, 0, {
                err: err,
                subject: subject
              }));
            } else {
              var value = innerArgs.length <= 1 ? innerArgs[0] : innerArgs;

              _this2.add(scheduler.schedule(dispatchNext, 0, {
                value: value,
                subject: subject
              }));
            }
          };

          try {
            callbackFunc.apply(context, [].concat(_toConsumableArray(args), [handler]));
          } catch (err) {
            this.add(scheduler.schedule(dispatchError, 0, {
              err: err,
              subject: subject
            }));
          }
        }

        this.add(subject.subscribe(subscriber));
      }

      function dispatchNext(arg) {
        var value = arg.value,
            subject = arg.subject;
        subject.next(value);
        subject.complete();
      }

      function dispatchError(arg) {
        var err = arg.err,
            subject = arg.subject;
        subject.error(err);
      } //# sourceMappingURL=bindNodeCallback.js.map

      /***/

    },

    /***/
    67537:
    /*!****************************************************************************!*\
      !*** ./node_modules/rxjs/_esm2015/internal/observable/fromEventPattern.js ***!
      \****************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "fromEventPattern": function fromEventPattern() {
          return (
            /* binding */
            _fromEventPattern
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _Observable__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../Observable */
      85087);
      /* harmony import */


      var _util_isArray__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../util/isArray */
      69622);
      /* harmony import */


      var _util_isFunction__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../util/isFunction */
      13673);
      /* harmony import */


      var _operators_map__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../operators/map */
      88561);

      function _fromEventPattern(addHandler, removeHandler, resultSelector) {
        if (resultSelector) {
          return _fromEventPattern(addHandler, removeHandler).pipe((0, _operators_map__WEBPACK_IMPORTED_MODULE_0__.map)(function (args) {
            return (0, _util_isArray__WEBPACK_IMPORTED_MODULE_1__.isArray)(args) ? resultSelector.apply(void 0, _toConsumableArray(args)) : resultSelector(args);
          }));
        }

        return new _Observable__WEBPACK_IMPORTED_MODULE_2__.Observable(function (subscriber) {
          var handler = function handler() {
            for (var _len7 = arguments.length, e = new Array(_len7), _key7 = 0; _key7 < _len7; _key7++) {
              e[_key7] = arguments[_key7];
            }

            return subscriber.next(e.length === 1 ? e[0] : e);
          };

          var retValue;

          try {
            retValue = addHandler(handler);
          } catch (err) {
            subscriber.error(err);
            return undefined;
          }

          if (!(0, _util_isFunction__WEBPACK_IMPORTED_MODULE_3__.isFunction)(removeHandler)) {
            return undefined;
          }

          return function () {
            return removeHandler(handler, retValue);
          };
        });
      } //# sourceMappingURL=fromEventPattern.js.map

      /***/

    },

    /***/
    36286:
    /*!********************************************************************!*\
      !*** ./node_modules/rxjs/_esm2015/internal/observable/generate.js ***!
      \********************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "generate": function generate() {
          return (
            /* binding */
            _generate
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _Observable__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../Observable */
      85087);
      /* harmony import */


      var _util_identity__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../util/identity */
      37846);
      /* harmony import */


      var _util_isScheduler__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../util/isScheduler */
      97204);

      function _generate(initialStateOrOptions, condition, iterate, resultSelectorOrObservable, scheduler) {
        var resultSelector;
        var initialState;

        if (arguments.length == 1) {
          var options = initialStateOrOptions;
          initialState = options.initialState;
          condition = options.condition;
          iterate = options.iterate;
          resultSelector = options.resultSelector || _util_identity__WEBPACK_IMPORTED_MODULE_0__.identity;
          scheduler = options.scheduler;
        } else if (resultSelectorOrObservable === undefined || (0, _util_isScheduler__WEBPACK_IMPORTED_MODULE_1__.isScheduler)(resultSelectorOrObservable)) {
          initialState = initialStateOrOptions;
          resultSelector = _util_identity__WEBPACK_IMPORTED_MODULE_0__.identity;
          scheduler = resultSelectorOrObservable;
        } else {
          initialState = initialStateOrOptions;
          resultSelector = resultSelectorOrObservable;
        }

        return new _Observable__WEBPACK_IMPORTED_MODULE_2__.Observable(function (subscriber) {
          var state = initialState;

          if (scheduler) {
            return scheduler.schedule(dispatch, 0, {
              subscriber: subscriber,
              iterate: iterate,
              condition: condition,
              resultSelector: resultSelector,
              state: state
            });
          }

          do {
            if (condition) {
              var conditionResult = void 0;

              try {
                conditionResult = condition(state);
              } catch (err) {
                subscriber.error(err);
                return undefined;
              }

              if (!conditionResult) {
                subscriber.complete();
                break;
              }
            }

            var value = void 0;

            try {
              value = resultSelector(state);
            } catch (err) {
              subscriber.error(err);
              return undefined;
            }

            subscriber.next(value);

            if (subscriber.closed) {
              break;
            }

            try {
              state = iterate(state);
            } catch (err) {
              subscriber.error(err);
              return undefined;
            }
          } while (true);

          return undefined;
        });
      }

      function dispatch(state) {
        var subscriber = state.subscriber,
            condition = state.condition;

        if (subscriber.closed) {
          return undefined;
        }

        if (state.needIterate) {
          try {
            state.state = state.iterate(state.state);
          } catch (err) {
            subscriber.error(err);
            return undefined;
          }
        } else {
          state.needIterate = true;
        }

        if (condition) {
          var conditionResult;

          try {
            conditionResult = condition(state.state);
          } catch (err) {
            subscriber.error(err);
            return undefined;
          }

          if (!conditionResult) {
            subscriber.complete();
            return undefined;
          }

          if (subscriber.closed) {
            return undefined;
          }
        }

        var value;

        try {
          value = state.resultSelector(state.state);
        } catch (err) {
          subscriber.error(err);
          return undefined;
        }

        if (subscriber.closed) {
          return undefined;
        }

        subscriber.next(value);

        if (subscriber.closed) {
          return undefined;
        }

        return this.schedule(state);
      } //# sourceMappingURL=generate.js.map

      /***/

    },

    /***/
    78376:
    /*!***************************************************************!*\
      !*** ./node_modules/rxjs/_esm2015/internal/observable/iif.js ***!
      \***************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "iif": function iif() {
          return (
            /* binding */
            _iif
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _defer__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ./defer */
      59765);
      /* harmony import */


      var _empty__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./empty */
      23974);

      function _iif(condition) {
        var trueResult = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : _empty__WEBPACK_IMPORTED_MODULE_0__.EMPTY;
        var falseResult = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : _empty__WEBPACK_IMPORTED_MODULE_0__.EMPTY;
        return (0, _defer__WEBPACK_IMPORTED_MODULE_1__.defer)(function () {
          return condition() ? trueResult : falseResult;
        });
      } //# sourceMappingURL=iif.js.map

      /***/

    },

    /***/
    40847:
    /*!*****************************************************************************!*\
      !*** ./node_modules/rxjs/_esm2015/internal/observable/onErrorResumeNext.js ***!
      \*****************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "onErrorResumeNext": function onErrorResumeNext() {
          return (
            /* binding */
            _onErrorResumeNext
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _Observable__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../Observable */
      85087);
      /* harmony import */


      var _from__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ./from */
      58538);
      /* harmony import */


      var _util_isArray__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../util/isArray */
      69622);
      /* harmony import */


      var _empty__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./empty */
      23974);

      function _onErrorResumeNext() {
        for (var _len8 = arguments.length, sources = new Array(_len8), _key8 = 0; _key8 < _len8; _key8++) {
          sources[_key8] = arguments[_key8];
        }

        if (sources.length === 0) {
          return _empty__WEBPACK_IMPORTED_MODULE_0__.EMPTY;
        }

        var first = sources[0],
            remainder = sources.slice(1);

        if (sources.length === 1 && (0, _util_isArray__WEBPACK_IMPORTED_MODULE_1__.isArray)(first)) {
          return _onErrorResumeNext.apply(void 0, _toConsumableArray(first));
        }

        return new _Observable__WEBPACK_IMPORTED_MODULE_2__.Observable(function (subscriber) {
          var subNext = function subNext() {
            return subscriber.add(_onErrorResumeNext.apply(void 0, _toConsumableArray(remainder)).subscribe(subscriber));
          };

          return (0, _from__WEBPACK_IMPORTED_MODULE_3__.from)(first).subscribe({
            next: function next(value) {
              subscriber.next(value);
            },
            error: subNext,
            complete: subNext
          });
        });
      } //# sourceMappingURL=onErrorResumeNext.js.map

      /***/

    },

    /***/
    52590:
    /*!*****************************************************************!*\
      !*** ./node_modules/rxjs/_esm2015/internal/observable/pairs.js ***!
      \*****************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "pairs": function pairs() {
          return (
            /* binding */
            _pairs
          );
        },

        /* harmony export */
        "dispatch": function dispatch() {
          return (
            /* binding */
            _dispatch
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _Observable__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../Observable */
      85087);
      /* harmony import */


      var _Subscription__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../Subscription */
      88984);

      function _pairs(obj, scheduler) {
        if (!scheduler) {
          return new _Observable__WEBPACK_IMPORTED_MODULE_0__.Observable(function (subscriber) {
            var keys = Object.keys(obj);

            for (var i = 0; i < keys.length && !subscriber.closed; i++) {
              var key = keys[i];

              if (obj.hasOwnProperty(key)) {
                subscriber.next([key, obj[key]]);
              }
            }

            subscriber.complete();
          });
        } else {
          return new _Observable__WEBPACK_IMPORTED_MODULE_0__.Observable(function (subscriber) {
            var keys = Object.keys(obj);
            var subscription = new _Subscription__WEBPACK_IMPORTED_MODULE_1__.Subscription();
            subscription.add(scheduler.schedule(_dispatch, 0, {
              keys: keys,
              index: 0,
              subscriber: subscriber,
              subscription: subscription,
              obj: obj
            }));
            return subscription;
          });
        }
      }

      function _dispatch(state) {
        var keys = state.keys,
            index = state.index,
            subscriber = state.subscriber,
            subscription = state.subscription,
            obj = state.obj;

        if (!subscriber.closed) {
          if (index < keys.length) {
            var key = keys[index];
            subscriber.next([key, obj[key]]);
            subscription.add(this.schedule({
              keys: keys,
              index: index + 1,
              subscriber: subscriber,
              subscription: subscription,
              obj: obj
            }));
          } else {
            subscriber.complete();
          }
        }
      } //# sourceMappingURL=pairs.js.map

      /***/

    },

    /***/
    29514:
    /*!*********************************************************************!*\
      !*** ./node_modules/rxjs/_esm2015/internal/observable/partition.js ***!
      \*********************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "partition": function partition() {
          return (
            /* binding */
            _partition
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _util_not__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../util/not */
      57586);
      /* harmony import */


      var _util_subscribeTo__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../util/subscribeTo */
      7548);
      /* harmony import */


      var _operators_filter__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../operators/filter */
      63305);
      /* harmony import */


      var _Observable__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../Observable */
      85087);

      function _partition(source, predicate, thisArg) {
        return [(0, _operators_filter__WEBPACK_IMPORTED_MODULE_0__.filter)(predicate, thisArg)(new _Observable__WEBPACK_IMPORTED_MODULE_1__.Observable((0, _util_subscribeTo__WEBPACK_IMPORTED_MODULE_2__.subscribeTo)(source))), (0, _operators_filter__WEBPACK_IMPORTED_MODULE_0__.filter)((0, _util_not__WEBPACK_IMPORTED_MODULE_3__.not)(predicate, thisArg))(new _Observable__WEBPACK_IMPORTED_MODULE_1__.Observable((0, _util_subscribeTo__WEBPACK_IMPORTED_MODULE_2__.subscribeTo)(source)))];
      } //# sourceMappingURL=partition.js.map

      /***/

    },

    /***/
    3985:
    /*!*****************************************************************!*\
      !*** ./node_modules/rxjs/_esm2015/internal/observable/range.js ***!
      \*****************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "range": function range() {
          return (
            /* binding */
            _range
          );
        },

        /* harmony export */
        "dispatch": function dispatch() {
          return (
            /* binding */
            _dispatch2
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _Observable__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../Observable */
      85087);

      function _range() {
        var start = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        var count = arguments.length > 1 ? arguments[1] : undefined;
        var scheduler = arguments.length > 2 ? arguments[2] : undefined;
        return new _Observable__WEBPACK_IMPORTED_MODULE_0__.Observable(function (subscriber) {
          if (count === undefined) {
            count = start;
            start = 0;
          }

          var index = 0;
          var current = start;

          if (scheduler) {
            return scheduler.schedule(_dispatch2, 0, {
              index: index,
              count: count,
              start: start,
              subscriber: subscriber
            });
          } else {
            do {
              if (index++ >= count) {
                subscriber.complete();
                break;
              }

              subscriber.next(current++);

              if (subscriber.closed) {
                break;
              }
            } while (true);
          }

          return undefined;
        });
      }

      function _dispatch2(state) {
        var start = state.start,
            index = state.index,
            count = state.count,
            subscriber = state.subscriber;

        if (index >= count) {
          subscriber.complete();
          return;
        }

        subscriber.next(start);

        if (subscriber.closed) {
          return;
        }

        state.index = index + 1;
        state.start = start + 1;
        this.schedule(state);
      } //# sourceMappingURL=range.js.map

      /***/

    },

    /***/
    81254:
    /*!*****************************************************************!*\
      !*** ./node_modules/rxjs/_esm2015/internal/observable/using.js ***!
      \*****************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "using": function using() {
          return (
            /* binding */
            _using
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _Observable__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../Observable */
      85087);
      /* harmony import */


      var _from__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ./from */
      58538);
      /* harmony import */


      var _empty__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./empty */
      23974);

      function _using(resourceFactory, observableFactory) {
        return new _Observable__WEBPACK_IMPORTED_MODULE_0__.Observable(function (subscriber) {
          var resource;

          try {
            resource = resourceFactory();
          } catch (err) {
            subscriber.error(err);
            return undefined;
          }

          var result;

          try {
            result = observableFactory(resource);
          } catch (err) {
            subscriber.error(err);
            return undefined;
          }

          var source = result ? (0, _from__WEBPACK_IMPORTED_MODULE_1__.from)(result) : _empty__WEBPACK_IMPORTED_MODULE_2__.EMPTY;
          var subscription = source.subscribe(subscriber);
          return function () {
            subscription.unsubscribe();

            if (resource) {
              resource.unsubscribe();
            }
          };
        });
      } //# sourceMappingURL=using.js.map

      /***/

    },

    /***/
    86484:
    /*!******************************************************************!*\
      !*** ./node_modules/rxjs/_esm2015/internal/operators/groupBy.js ***!
      \******************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "groupBy": function groupBy() {
          return (
            /* binding */
            _groupBy
          );
        },

        /* harmony export */
        "GroupedObservable": function GroupedObservable() {
          return (
            /* binding */
            _GroupedObservable
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _Subscriber__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../Subscriber */
      28744);
      /* harmony import */


      var _Subscription__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../Subscription */
      88984);
      /* harmony import */


      var _Observable__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../Observable */
      85087);
      /* harmony import */


      var _Subject__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../Subject */
      6006);

      function _groupBy(keySelector, elementSelector, durationSelector, subjectSelector) {
        return function (source) {
          return source.lift(new GroupByOperator(keySelector, elementSelector, durationSelector, subjectSelector));
        };
      }

      var GroupByOperator = /*#__PURE__*/function () {
        function GroupByOperator(keySelector, elementSelector, durationSelector, subjectSelector) {
          _classCallCheck(this, GroupByOperator);

          this.keySelector = keySelector;
          this.elementSelector = elementSelector;
          this.durationSelector = durationSelector;
          this.subjectSelector = subjectSelector;
        }

        return _createClass(GroupByOperator, [{
          key: "call",
          value: function call(subscriber, source) {
            return source.subscribe(new GroupBySubscriber(subscriber, this.keySelector, this.elementSelector, this.durationSelector, this.subjectSelector));
          }
        }]);
      }();

      var GroupBySubscriber = /*#__PURE__*/function (_Subscriber__WEBPACK_) {
        function GroupBySubscriber(destination, keySelector, elementSelector, durationSelector, subjectSelector) {
          var _this3;

          _classCallCheck(this, GroupBySubscriber);

          _this3 = _callSuper(this, GroupBySubscriber, [destination]);
          _this3.keySelector = keySelector;
          _this3.elementSelector = elementSelector;
          _this3.durationSelector = durationSelector;
          _this3.subjectSelector = subjectSelector;
          _this3.groups = null;
          _this3.attemptedToUnsubscribe = false;
          _this3.count = 0;
          return _this3;
        }

        _inherits(GroupBySubscriber, _Subscriber__WEBPACK_);

        return _createClass(GroupBySubscriber, [{
          key: "_next",
          value: function _next(value) {
            var key;

            try {
              key = this.keySelector(value);
            } catch (err) {
              this.error(err);
              return;
            }

            this._group(value, key);
          }
        }, {
          key: "_group",
          value: function _group(value, key) {
            var groups = this.groups;

            if (!groups) {
              groups = this.groups = new Map();
            }

            var group = groups.get(key);
            var element;

            if (this.elementSelector) {
              try {
                element = this.elementSelector(value);
              } catch (err) {
                this.error(err);
              }
            } else {
              element = value;
            }

            if (!group) {
              group = this.subjectSelector ? this.subjectSelector() : new _Subject__WEBPACK_IMPORTED_MODULE_1__.Subject();
              groups.set(key, group);
              var groupedObservable = new _GroupedObservable(key, group, this);
              this.destination.next(groupedObservable);

              if (this.durationSelector) {
                var duration;

                try {
                  duration = this.durationSelector(new _GroupedObservable(key, group));
                } catch (err) {
                  this.error(err);
                  return;
                }

                this.add(duration.subscribe(new GroupDurationSubscriber(key, group, this)));
              }
            }

            if (!group.closed) {
              group.next(element);
            }
          }
        }, {
          key: "_error",
          value: function _error(err) {
            var groups = this.groups;

            if (groups) {
              groups.forEach(function (group, key) {
                group.error(err);
              });
              groups.clear();
            }

            this.destination.error(err);
          }
        }, {
          key: "_complete",
          value: function _complete() {
            var groups = this.groups;

            if (groups) {
              groups.forEach(function (group, key) {
                group.complete();
              });
              groups.clear();
            }

            this.destination.complete();
          }
        }, {
          key: "removeGroup",
          value: function removeGroup(key) {
            this.groups["delete"](key);
          }
        }, {
          key: "unsubscribe",
          value: function unsubscribe() {
            if (!this.closed) {
              this.attemptedToUnsubscribe = true;

              if (this.count === 0) {
                _get(_getPrototypeOf(GroupBySubscriber.prototype), "unsubscribe", this).call(this);
              }
            }
          }
        }]);
      }(_Subscriber__WEBPACK_IMPORTED_MODULE_0__.Subscriber);

      var GroupDurationSubscriber = /*#__PURE__*/function (_Subscriber__WEBPACK_2) {
        function GroupDurationSubscriber(key, group, parent) {
          var _this4;

          _classCallCheck(this, GroupDurationSubscriber);

          _this4 = _callSuper(this, GroupDurationSubscriber, [group]);
          _this4.key = key;
          _this4.group = group;
          _this4.parent = parent;
          return _this4;
        }

        _inherits(GroupDurationSubscriber, _Subscriber__WEBPACK_2);

        return _createClass(GroupDurationSubscriber, [{
          key: "_next",
          value: function _next(value) {
            this.complete();
          }
        }, {
          key: "_unsubscribe",
          value: function _unsubscribe() {
            var parent = this.parent,
                key = this.key;
            this.key = this.parent = null;

            if (parent) {
              parent.removeGroup(key);
            }
          }
        }]);
      }(_Subscriber__WEBPACK_IMPORTED_MODULE_0__.Subscriber);

      var _GroupedObservable = /*#__PURE__*/function (_Observable__WEBPACK_) {
        function _GroupedObservable(key, groupSubject, refCountSubscription) {
          var _this5;

          _classCallCheck(this, _GroupedObservable);

          _this5 = _callSuper(this, _GroupedObservable);
          _this5.key = key;
          _this5.groupSubject = groupSubject;
          _this5.refCountSubscription = refCountSubscription;
          return _this5;
        }

        _inherits(_GroupedObservable, _Observable__WEBPACK_);

        return _createClass(_GroupedObservable, [{
          key: "_subscribe",
          value: function _subscribe(subscriber) {
            var subscription = new _Subscription__WEBPACK_IMPORTED_MODULE_3__.Subscription();
            var refCountSubscription = this.refCountSubscription,
                groupSubject = this.groupSubject;

            if (refCountSubscription && !refCountSubscription.closed) {
              subscription.add(new InnerRefCountSubscription(refCountSubscription));
            }

            subscription.add(groupSubject.subscribe(subscriber));
            return subscription;
          }
        }]);
      }(_Observable__WEBPACK_IMPORTED_MODULE_2__.Observable);

      var InnerRefCountSubscription = /*#__PURE__*/function (_Subscription__WEBPAC) {
        function InnerRefCountSubscription(parent) {
          var _this6;

          _classCallCheck(this, InnerRefCountSubscription);

          _this6 = _callSuper(this, InnerRefCountSubscription);
          _this6.parent = parent;
          parent.count++;
          return _this6;
        }

        _inherits(InnerRefCountSubscription, _Subscription__WEBPAC);

        return _createClass(InnerRefCountSubscription, [{
          key: "unsubscribe",
          value: function unsubscribe() {
            var parent = this.parent;

            if (!parent.closed && !this.closed) {
              _get(_getPrototypeOf(InnerRefCountSubscription.prototype), "unsubscribe", this).call(this);

              parent.count -= 1;

              if (parent.count === 0 && parent.attemptedToUnsubscribe) {
                parent.unsubscribe();
              }
            }
          }
        }]);
      }(_Subscription__WEBPACK_IMPORTED_MODULE_3__.Subscription); //# sourceMappingURL=groupBy.js.map

      /***/

    },

    /***/
    62585:
    /*!*******************************************************************************!*\
      !*** ./node_modules/rxjs/_esm2015/internal/scheduler/VirtualTimeScheduler.js ***!
      \*******************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "VirtualTimeScheduler": function VirtualTimeScheduler() {
          return (
            /* binding */
            _VirtualTimeScheduler
          );
        },

        /* harmony export */
        "VirtualAction": function VirtualAction() {
          return (
            /* binding */
            _VirtualAction
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _AsyncAction__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ./AsyncAction */
      80256);
      /* harmony import */


      var _AsyncScheduler__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./AsyncScheduler */
      57815);

      var _VirtualTimeScheduler = /*#__PURE__*/function (_AsyncScheduler__WEBP) {
        function _VirtualTimeScheduler() {
          var _this7;

          var SchedulerAction = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : _VirtualAction;
          var maxFrames = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : Number.POSITIVE_INFINITY;

          _classCallCheck(this, _VirtualTimeScheduler);

          _this7 = _callSuper(this, _VirtualTimeScheduler, [SchedulerAction, function () {
            return _this7.frame;
          }]);
          _this7.maxFrames = maxFrames;
          _this7.frame = 0;
          _this7.index = -1;
          return _this7;
        }

        _inherits(_VirtualTimeScheduler, _AsyncScheduler__WEBP);

        return _createClass(_VirtualTimeScheduler, [{
          key: "flush",
          value: function flush() {
            var actions = this.actions,
                maxFrames = this.maxFrames;
            var error, action;

            while ((action = actions[0]) && action.delay <= maxFrames) {
              actions.shift();
              this.frame = action.delay;

              if (error = action.execute(action.state, action.delay)) {
                break;
              }
            }

            if (error) {
              while (action = actions.shift()) {
                action.unsubscribe();
              }

              throw error;
            }
          }
        }]);
      }(_AsyncScheduler__WEBPACK_IMPORTED_MODULE_0__.AsyncScheduler);

      _VirtualTimeScheduler.frameTimeFactor = 10;

      var _VirtualAction = /*#__PURE__*/function (_AsyncAction__WEBPACK) {
        function _VirtualAction(scheduler, work) {
          var _this8;

          var index = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : scheduler.index += 1;

          _classCallCheck(this, _VirtualAction);

          _this8 = _callSuper(this, _VirtualAction, [scheduler, work]);
          _this8.scheduler = scheduler;
          _this8.work = work;
          _this8.index = index;
          _this8.active = true;
          _this8.index = scheduler.index = index;
          return _this8;
        }

        _inherits(_VirtualAction, _AsyncAction__WEBPACK);

        return _createClass(_VirtualAction, [{
          key: "schedule",
          value: function schedule(state) {
            var delay = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;

            if (!this.id) {
              return _get(_getPrototypeOf(_VirtualAction.prototype), "schedule", this).call(this, state, delay);
            }

            this.active = false;
            var action = new _VirtualAction(this.scheduler, this.work);
            this.add(action);
            return action.schedule(state, delay);
          }
        }, {
          key: "requestAsyncId",
          value: function requestAsyncId(scheduler, id) {
            var delay = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
            this.delay = scheduler.frame + delay;
            var actions = scheduler.actions;
            actions.push(this);
            actions.sort(_VirtualAction.sortActions);
            return true;
          }
        }, {
          key: "recycleAsyncId",
          value: function recycleAsyncId(scheduler, id) {
            var delay = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
            return undefined;
          }
        }, {
          key: "_execute",
          value: function _execute(state, delay) {
            if (this.active === true) {
              return _get(_getPrototypeOf(_VirtualAction.prototype), "_execute", this).call(this, state, delay);
            }
          }
        }], [{
          key: "sortActions",
          value: function sortActions(a, b) {
            if (a.delay === b.delay) {
              if (a.index === b.index) {
                return 0;
              } else if (a.index > b.index) {
                return 1;
              } else {
                return -1;
              }
            } else if (a.delay > b.delay) {
              return 1;
            } else {
              return -1;
            }
          }
        }]);
      }(_AsyncAction__WEBPACK_IMPORTED_MODULE_1__.AsyncAction); //# sourceMappingURL=VirtualTimeScheduler.js.map

      /***/

    },

    /***/
    57586:
    /*!*********************************************************!*\
      !*** ./node_modules/rxjs/_esm2015/internal/util/not.js ***!
      \*********************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "not": function not() {
          return (
            /* binding */
            _not
          );
        }
        /* harmony export */

      });

      function _not(pred, thisArg) {
        function notPred() {
          return !notPred.pred.apply(notPred.thisArg, arguments);
        }

        notPred.pred = pred;
        notPred.thisArg = thisArg;
        return notPred;
      } //# sourceMappingURL=not.js.map

      /***/

    },

    /***/
    99304:
    /*!************************************************!*\
      !*** ./node_modules/rxjs/add/observable/of.js ***!
      \************************************************/

    /***/
    function _(__unused_webpack_module, exports, __webpack_require__) {
      "use strict";

      Object.defineProperty(exports, "__esModule", {
        value: true
      });

      __webpack_require__(
      /*! rxjs-compat/add/observable/of */
      1039); //# sourceMappingURL=of.js.map

      /***/

    },

    /***/
    15366:
    /*!***************************************************!*\
      !*** ./src/app/@core/api/student-data.service.ts ***!
      \***************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "StudentDataService": function StudentDataService() {
          return (
            /* binding */
            _StudentDataService
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! rxjs */
      267);
      /* harmony import */


      var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! rxjs */
      58538);
      /* harmony import */


      var rxjs_add_observable_of__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! rxjs/add/observable/of */
      99304);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! rxjs/operators */
      32812);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _api_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ./api.service */
      66948);
      /* harmony import */


      var _utils_config_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../utils/config.service */
      95698);
      /* harmony import */


      var _angular_common_http__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! @angular/common/http */
      31887);
      /* harmony import */


      var _auth_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ./auth.service */
      20586);

      var _StudentDataService = /*#__PURE__*/function () {
        function _StudentDataService(apiService, configService, http, authService) {
          _classCallCheck(this, _StudentDataService);

          this.apiService = apiService;
          this.configService = configService;
          this.http = http;
          this.authService = authService;
          this.service = 'student-http';
          this.urlTenantHostnameV1 = '/api/v2';
        }

        return _createClass(_StudentDataService, [{
          key: "studentSimpleExportExcel",
          value: function studentSimpleExportExcel(params) {
            return this.apiService.get(this.service, this.urlTenantHostnameV1 + '/excel/sheet/student/simple', params, true, false, {
              responseType: 'blob'
            });
          }
        }, {
          key: "studentCompleteExportExcel",
          value: function studentCompleteExportExcel(params) {
            return this.apiService.get(this.service, this.urlTenantHostnameV1 + '/excel/sheet/student/complete', params, true, false, {
              responseType: 'blob'
            });
          }
        }, {
          key: "get",
          value: function get() {
            var param = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            return (0, rxjs__WEBPACK_IMPORTED_MODULE_4__.of)({
              data: [{
                student_id: 40505,
                student_name: 'name1',
                nis: '5400',
                active: true,
                gender: 'M',
                class_member_id: 92146,
                place_of_birth: 'Jakarta',
                date_of_birth: '2009-08-01',
                class_name: '6A',
                school_level_name: 'SD',
                year_level_name: 'VI',
                school_short_address: 'SD Strada Santo Petrus',
                academic_year: '2020-2021',
                period_id: 11,
                period_name: 'Genap',
                school_location_id: 45,
                school_level_id: 11,
                year_level_id: 18,
                pathway_id: 10,
                pathway_name: null,
                class_id: 2935,
                teacher_name: null,
                unpaid_school_fee: false,
                father_name: 'Calvin Kaensige',
                father_cellular_number: '081276381263',
                mother_name: 'Mother',
                mother_cellular_number: null,
                guardian_name: null,
                guardian_cellular_number: null
              }, {
                student_id: 98477,
                student_name: 'name2',
                nis: '4960',
                active: true,
                gender: 'M',
                class_member_id: 92146,
                place_of_birth: 'Jakarta',
                date_of_birth: '2009-08-01',
                class_name: '6A',
                school_level_name: 'SD',
                year_level_name: 'VI',
                school_short_address: 'SD Strada Santo Petrus',
                academic_year: '2020-2021',
                period_id: 11,
                period_name: 'Genap',
                school_location_id: 44,
                school_level_id: 11,
                year_level_id: 15,
                pathway_id: 10,
                pathway_name: null,
                class_id: 2935,
                teacher_name: null,
                unpaid_school_fee: false,
                father_name: 'hjgdakjsh asd',
                father_cellular_number: null,
                mother_name: 'asdasd as',
                mother_cellular_number: null,
                guardian_name: null,
                guardian_cellular_number: null
              }, {
                student_id: 40506,
                student_name: 'name3',
                nis: '5401',
                active: true,
                gender: 'M',
                class_member_id: 92146,
                place_of_birth: 'Jakarta',
                date_of_birth: '2009-08-01',
                class_name: '6A',
                school_level_name: 'SD',
                year_level_name: 'VI',
                school_short_address: 'SD Strada Santo Petrus',
                academic_year: '2020-2021',
                period_id: 11,
                period_name: 'Genap',
                school_location_id: 45,
                school_level_id: 11,
                year_level_id: 18,
                pathway_id: 10,
                pathway_name: null,
                class_id: 2935,
                teacher_name: null,
                unpaid_school_fee: false,
                father_name: 'asdsad wqe',
                father_cellular_number: null,
                mother_name: 'Mother',
                mother_cellular_number: null,
                guardian_name: null,
                guardian_cellular_number: null
              }, {
                student_id: 41645,
                student_name: 'name4',
                nis: '98178691',
                active: true,
                gender: 'M',
                class_member_id: 92146,
                place_of_birth: 'Jakarta',
                date_of_birth: '2009-08-01',
                class_name: '6A',
                school_level_name: 'SD',
                year_level_name: 'VI',
                school_short_address: 'SD Strada Santo Petrus',
                academic_year: '2020-2021',
                period_id: 11,
                period_name: 'Genap',
                school_location_id: 45,
                school_level_id: 11,
                year_level_id: 18,
                pathway_id: 10,
                pathway_name: null,
                class_id: 2935,
                teacher_name: null,
                unpaid_school_fee: false,
                father_name: 'father 3',
                father_cellular_number: null,
                mother_name: 'mother 2',
                mother_cellular_number: null,
                guardian_name: 'guardian 4',
                guardian_cellular_number: null
              }],
              message: 'success',
              meta: {
                page: {
                  offset: 0,
                  page_number: 0,
                  size: 4,
                  total_elements: 4
                }
              },
              status: true,
              version: 'v1'
            });
          }
        }, {
          key: "getStudentList",
          value: function getStudentList() {
            var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            return this.apiService.get(this.service, this.urlTenantHostnameV1 + '/student', params);
          }
        }, {
          key: "getStudentEditList",
          value: function getStudentEditList() {
            var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            return this.apiService.get(this.service, this.urlTenantHostnameV1 + '/student-edit', params);
          }
        }, {
          key: "getStudentProfile",
          value: function getStudentProfile(student_id) {
            return this.apiService.get(this.service, this.urlTenantHostnameV1 + "/profile/".concat(student_id));
          }
        }, {
          key: "studentProfileSave",
          value: function studentProfileSave(data) {
            return this.apiService.patch(this.service, this.urlTenantHostnameV1 + '/profile', data);
          }
        }, {
          key: "getById",
          value: function getById(id) {
            return (0, rxjs__WEBPACK_IMPORTED_MODULE_4__.of)({
              data: {
                student_id: 40505,
                religion_name: 'CHRISTIANITY',
                agama: 'KRISTEN',
                nationality_name: 'INDONESIAN',
                country_name: 'INDONESIA',
                province_name: '',
                class_name: '',
                school_level_name: 'Sekolah Dasar',
                year_level_name: 'VI',
                student_name: 'A\'aron Rafaelo Kaensige',
                student_nickname: 'A\'aron',
                nis: '5400',
                nis_school: '',
                nisn: '',
                admission_form_id: '',
                enrollment_status: 'NORMAL',
                enroll_school_level_id: 11,
                enroll_year_level_id: 18,
                enroll_school_location_id: 45,
                enroll_school_level_name: 'SD Strada Santo Petrus',
                enroll_year_level_name: 'VI',
                join_date_school: '2015-07-01',
                gender: 'M',
                religion_id: 13,
                place_of_birth: 'Jakarta',
                date_of_birth: '2009-08-01',
                nationality_id: 109,
                identification_number: '',
                passport_no: '',
                passport_expired_date: null,
                kitas_no: '',
                kitas_expired_date: null,
                most_used_lang: '',
                phone_number: '',
                cellular_number: '',
                email: 'a\'aron_rafaelokaensige@sokrates.co.id',
                alternative_email_address: '',
                address_line1: 'Jl. Ganggeng XII No. 79 TG Priok Jakarta Utara',
                address_line2: '',
                city: '',
                districts: '',
                sub_district: '',
                village: '',
                postal_code: '',
                province_id: 0,
                country_id: 109,
                mailing_address_line1: '',
                mailing_address_line2: '',
                mailing_city: '',
                mailing_postal_code: '',
                mailing_province_id: 0,
                mailing_province_name: '',
                mailing_country_id: 0,
                current_address_line1: '',
                current_city: '',
                current_districts: '',
                current_sub_district: '',
                current_village: '',
                mailing_districts: '',
                mailing_sub_district: '',
                mailing_village: '',
                current_postal_code: '',
                current_province_id: 0,
                current_province_name: '',
                current_country_id: 0,
                current_country_name: '',
                living_with: '',
                distance_to_school: '',
                transport_to_school: '',
                student_photo_pathfile: 'https://sokrates-multitenant-development-bucket.s3.amazonaws.com/pri/storage/zzzzzzzz-3fcd-4503-aacd-66b63e66eadd',
                set_mailing_address_line1: '',
                set_mailing_address_line2: '',
                child_status: '',
                active: true,
                active_status: 'ACTIVE',
                non_active_datetime: '2021-01-13 15:31:09',
                reason: '',
                school_name: '',
                school_location_name: '',
                created_at: '2020-09-11 09:44:36',
                updated_at: '2021-01-28 17:20:19',
                unpaid_school_fee: false,
                student_parents: [{
                  student_parent_id: 64634,
                  parent_type: 'Father',
                  parent_name: 'Calvin Kaensige',
                  religion_id: 13,
                  gender: 'M',
                  place_of_birth: 'Jakarta',
                  date_of_birth: '2009-08-01',
                  nationality_id: 109,
                  identification_number: null,
                  passport_no: null,
                  passport_expired_date: null,
                  kitas_no: null,
                  kitas_expired_date: null,
                  phone_number: null,
                  cellular_number: null,
                  email: null,
                  address_line1: 'Jl. Ganggeng XII No. 79 TG Priok Jakarta Utara',
                  address_line2: null,
                  city: null,
                  postal_code: null,
                  province_id: null,
                  country_id: 109,
                  mailing_address_line1: '-',
                  mailing_address_line2: null,
                  last_education: null,
                  mailing_city: null,
                  mailing_postal_code: null,
                  mailing_province_id: null,
                  mailing_country_id: null,
                  employment_company: null,
                  job_title: null,
                  salary_range: null,
                  office_phone: null,
                  office_fax: null,
                  office_address_line1: null,
                  office_address_line2: null,
                  office_city: null,
                  office_postal_code: null,
                  office_province_id: null,
                  office_country_id: null,
                  student_primary_contact: 'Y',
                  relationship_to_student: null,
                  created_at: '2020-09-11 09:44:56',
                  updated_at: '2021-01-13 15:31:51',
                  deleted_at: null,
                  user_id: 86706,
                  student_id: 40505,
                  districts: null,
                  mailing_districts: null,
                  office_districts: null,
                  sub_district: null,
                  mailing_sub_district: null,
                  office_sub_district: null,
                  village: null,
                  mailing_village: null,
                  office_village: null,
                  user_uuid: '774b6cf2-f029-450c-836e-558800d89002',
                  religion_name: 'CHRISTIANITY',
                  agama: 'KRISTEN',
                  country_name: 'INDONESIA',
                  nationality_name: 'INDONESIAN',
                  office_country_name: null,
                  mailing_country_name: null,
                  province_name: null,
                  office_province_name: null
                }, {
                  student_parent_id: 69496,
                  parent_type: 'Mother',
                  parent_name: 'Mother',
                  religion_id: 15,
                  gender: null,
                  place_of_birth: 'JKT',
                  date_of_birth: '2021-01-01',
                  nationality_id: null,
                  identification_number: null,
                  passport_no: null,
                  passport_expired_date: null,
                  kitas_no: null,
                  kitas_expired_date: null,
                  phone_number: null,
                  cellular_number: null,
                  email: null,
                  address_line1: null,
                  address_line2: null,
                  city: null,
                  postal_code: null,
                  province_id: null,
                  country_id: null,
                  mailing_address_line1: null,
                  mailing_address_line2: null,
                  last_education: null,
                  mailing_city: null,
                  mailing_postal_code: null,
                  mailing_province_id: null,
                  mailing_country_id: null,
                  employment_company: null,
                  job_title: null,
                  salary_range: null,
                  office_phone: null,
                  office_fax: null,
                  office_address_line1: null,
                  office_address_line2: null,
                  office_city: null,
                  office_postal_code: null,
                  office_province_id: null,
                  office_country_id: null,
                  student_primary_contact: null,
                  relationship_to_student: null,
                  created_at: '2021-01-13 15:32:06',
                  updated_at: '2021-01-13 15:32:06',
                  deleted_at: null,
                  user_id: 86706,
                  student_id: 40505,
                  districts: null,
                  mailing_districts: null,
                  office_districts: null,
                  sub_district: null,
                  mailing_sub_district: null,
                  office_sub_district: null,
                  village: null,
                  mailing_village: null,
                  office_village: null,
                  user_uuid: '774b6cf2-f029-450c-836e-558800d89002',
                  religion_name: 'CATHOLICISM',
                  agama: 'KATOLIK',
                  country_name: null,
                  nationality_name: null,
                  office_country_name: null,
                  mailing_country_name: null,
                  province_name: null,
                  office_province_name: null
                }, {
                  student_parent_id: 69509,
                  parent_type: 'Guardian',
                  parent_name: 'asd',
                  religion_id: null,
                  gender: 'M',
                  place_of_birth: null,
                  date_of_birth: null,
                  nationality_id: null,
                  identification_number: null,
                  passport_no: null,
                  passport_expired_date: null,
                  kitas_no: null,
                  kitas_expired_date: null,
                  phone_number: null,
                  cellular_number: null,
                  email: null,
                  address_line1: null,
                  address_line2: null,
                  city: null,
                  postal_code: null,
                  province_id: null,
                  country_id: null,
                  mailing_address_line1: null,
                  mailing_address_line2: null,
                  last_education: null,
                  mailing_city: null,
                  mailing_postal_code: null,
                  mailing_province_id: null,
                  mailing_country_id: null,
                  employment_company: null,
                  job_title: null,
                  salary_range: null,
                  office_phone: null,
                  office_fax: null,
                  office_address_line1: null,
                  office_address_line2: null,
                  office_city: null,
                  office_postal_code: null,
                  office_province_id: null,
                  office_country_id: null,
                  student_primary_contact: null,
                  relationship_to_student: null,
                  created_at: '2021-02-05 12:44:41',
                  updated_at: '2021-02-05 12:44:41',
                  deleted_at: null,
                  user_id: 86706,
                  student_id: 40505,
                  districts: null,
                  mailing_districts: null,
                  office_districts: null,
                  sub_district: null,
                  mailing_sub_district: null,
                  office_sub_district: null,
                  village: null,
                  mailing_village: null,
                  office_village: null,
                  user_uuid: '774b6cf2-f029-450c-836e-558800d89002',
                  religion_name: null,
                  agama: null,
                  country_name: null,
                  nationality_name: null,
                  office_country_name: null,
                  mailing_country_name: null,
                  province_name: null,
                  office_province_name: null
                }],
                student_siblings: [{
                  student_parent_relation_id: 693,
                  student_name: 'Victoria Nathanya Putri Simanjuntak',
                  nis: '193016',
                  student_id: 359,
                  gender: 'F',
                  date_of_birth: '2007-03-06',
                  place_of_birth: 'Jakarta',
                  year_level_id: 20,
                  year_level_name: 'VIII'
                }],
                student_profile: {
                  student_profile_id: 0,
                  student_id: 0,
                  first_language: '',
                  other_language: '',
                  child_interest: '',
                  child_best_at: '',
                  child_achievements: '',
                  child_needs: '',
                  child_past: '',
                  concerns_academics: '',
                  concerns_speech: '',
                  concerns_motor_skills: '',
                  concerns_social_skills: '',
                  concerns_medical: '',
                  concerns_food_restrictions: '',
                  concerns_self_help: '',
                  suggestions: '',
                  questions_programme: '',
                  other_information: '',
                  assist_areas: '',
                  completed_by: '',
                  completed_at: ''
                },
                student_school_history: [],
                student_medical_record: {
                  student_id: 0,
                  student_medical_record_id: 0,
                  student_blood_type: '',
                  student_has_limited_physical_activity: '',
                  desc_has_limited_physical_activity: '',
                  student_has_special_equipment_needs: '',
                  desc_has_special_equipment_needs: '',
                  student_has_sensitive: '',
                  desc_has_sensitive: '',
                  student_has_regular_consumption: '',
                  desc_has_regular_consumption: '',
                  student_has_related_surgeries: '',
                  desc_has_related_surgeries: '',
                  student_has_other_concern: '',
                  desc_has_other_concern: '',
                  created_at: null,
                  updated_at: null
                },
                student_achievement: [{
                  achievement_year: 'year 1',
                  achievement_category_name: 'category 1',
                  achievement_event_name: 'event 1',
                  description: 'desc 1'
                }, {
                  achievement_year: 'year 2',
                  achievement_category_name: 'category 2',
                  achievement_event_name: 'event 2',
                  description: 'desc 2'
                }, {
                  achievement_year: 'year 3',
                  achievement_category_name: 'category 3',
                  achievement_event_name: 'event 4',
                  description: 'desc 3'
                }],
                student_medical_visit_record: [{
                  student_medical_visit_record_id: 9782,
                  student_id: 40505,
                  visit_date: '2021-02-19',
                  history: 'ASD',
                  diagnosis: 'ASD',
                  treatment: 'ASD',
                  height: 342,
                  weight: 123,
                  blood_pressure: '435'
                }],
                student_additional_data: [{
                  additional_desc: 'Anak Kandung',
                  additional_category_id: 11,
                  category_desc: 'Status dalam keluarga'
                }, {
                  additional_desc: '3',
                  additional_category_id: 10,
                  category_desc: 'Anak ke'
                }, {
                  additional_desc: 'SMP Strada Bhakti Wiyata',
                  additional_category_id: 12,
                  category_desc: 'Sekolah asal'
                }, {
                  additional_desc: '16 Juli 2018',
                  additional_category_id: 13,
                  category_desc: 'Diterima di sekolah ini tahun'
                }, {
                  additional_desc: 'X (Sepuluh)',
                  additional_category_id: 14,
                  category_desc: 'Diterima di sekolah ini kelas'
                }]
              },
              message: 'success',
              meta: {
                page: {
                  offset: 0,
                  page_number: 0,
                  size: 1,
                  total_elements: 1
                }
              },
              status: true,
              version: 'v1'
            });
          }
        }, {
          key: "updateStudent",
          value: function updateStudent(id, data) {
            return this.apiService.patch(this.service, this.urlTenantHostnameV1 + "/profile/".concat(id), data);
          }
        }, {
          key: "createStudentParents",
          value: function createStudentParents(id, data) {
            return this.apiService.put(this.service, this.urlTenantHostnameV1 + "/profile/".concat(id, "/parents"), data);
          }
        }, {
          key: "updateStudentParents",
          value: function updateStudentParents(id, data) {
            return this.apiService.patch(this.service, this.urlTenantHostnameV1 + "/profile/".concat(id, "/parents"), data);
          }
        }, {
          key: "updateStudentSiblings",
          value: function updateStudentSiblings(id, studentSibling) {
            return null;
          }
        }, {
          key: "addStudent",
          value: function addStudent(student) {
            return this.apiService.put(this.service, this.urlTenantHostnameV1 + '/student', student);
          }
        }, {
          key: "getStudentReportCard",
          value: function getStudentReportCard(param) {
            return (0, rxjs__WEBPACK_IMPORTED_MODULE_4__.of)({
              data: {
                student: {
                  student_id: 7812,
                  nis: '181910011',
                  student_name: 'Benedicta Chrisan Widayu'
                },
                "class": {
                  class_id: 2120,
                  class_name: 'XII IPS 1',
                  academic_calendar_id: 1102,
                  academic_year: '2020-2021',
                  period_id: 11,
                  school_level_relation_id: 96,
                  school_location_id: 29,
                  school_location_name: 'SMA Strada Bhakti Wiyata',
                  school_level_id: 13,
                  school_level_name: 'SMA',
                  year_level_id: 24,
                  year_level_name: 'XII',
                  pathway_id: 11,
                  pathway_name: 'IPS'
                },
                report: [{
                  module_name: 'Student Report Card Mid',
                  period_setup_settings_id: 3619,
                  academic_calendar_id: 1102,
                  period_setup_id: 10,
                  start_date: '2021-02-23 07:00:00',
                  end_date: '2021-03-31 23:59:00',
                  created_at: '2021-02-23T02:06:22.000000Z',
                  updated_at: '2021-02-23T02:44:08.000000Z',
                  deleted_at: null,
                  status: true,
                  shortname: 'MID'
                }, {
                  module_name: 'Student Report Card Period',
                  period_setup_settings_id: 3622,
                  academic_calendar_id: 1102,
                  period_setup_id: 11,
                  start_date: '2021-02-23 07:00:00',
                  end_date: '2021-03-31 23:59:00',
                  created_at: '2021-02-23T02:07:02.000000Z',
                  updated_at: '2021-02-23T02:44:45.000000Z',
                  deleted_at: null,
                  status: true,
                  shortname: 'PERIOD'
                }]
              },
              message: 'success',
              meta: {
                page: {
                  offset: 0,
                  page_number: 0,
                  size: 1,
                  total_elements: 1
                }
              },
              status: true,
              version: 'v1'
            });
          }
        }, {
          key: "getMaximumData",
          value: function getMaximumData(param) {
            return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/maximum-data', param);
          }
        }, {
          key: "getMaximumDataMonolith",
          value: function getMaximumDataMonolith(param) {
            var _this9 = this;

            // return this.apiService.postMonolith('customer/users/maximum', param);
            var url = this.configService.getClientUrl().concat("/customer/users/maximum"); // return this.http.post<any>(url, param, this.authService.httpOptionWithTokenMonolith());

            return (0, rxjs__WEBPACK_IMPORTED_MODULE_5__.from)(this.authService.httpOptionWithTokenMonolith()).pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.switchMap)(function (options) {
              return _this9.http.post(url, param, options);
            }));
          }
        }, {
          key: "getStudentGeneratedData",
          value: function getStudentGeneratedData(param) {
            return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/student-tenant-setting', param);
          }
        }, {
          key: "uploadStudentModal",
          value: function uploadStudentModal(data) {
            return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/upload-student', data);
          }
        }, {
          key: "blockOrUnblockStudents",
          value: function blockOrUnblockStudents(data) {
            return this.apiService.patch(this.service, this.urlTenantHostnameV1 + '/student/block-or-unblocks', data);
          }
        }, {
          key: "myStudents",
          value: function myStudents() {
            var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            return this.apiService.get(this.service, this.urlTenantHostnameV1 + '/my-students', params);
          }
        }, {
          key: "getMyProfile",
          value: function getMyProfile() {
            return this.apiService.get(this.service, this.urlTenantHostnameV1 + "/my-profile");
          }
        }, {
          key: "studentGuardianDetail",
          value: function studentGuardianDetail(student_id) {
            return this.apiService.get(this.service, this.urlTenantHostnameV1 + "/profile/".concat(student_id, "/guardian"));
          }
        }, {
          key: "studentGuardianUpdate",
          value: function studentGuardianUpdate(student_id, data) {
            return this.apiService.patch(this.service, this.urlTenantHostnameV1 + "/profile/".concat(student_id, "/guardian"), data);
          }
        }, {
          key: "studentMedicalRecordDetail",
          value: function studentMedicalRecordDetail(student_id) {
            return this.apiService.get(this.service, this.urlTenantHostnameV1 + "/profile/".concat(student_id, "/medical-record"));
          }
        }, {
          key: "studentMedicalRecordVisitDetail",
          value: function studentMedicalRecordVisitDetail(student_id) {
            return this.apiService.get(this.service, this.urlTenantHostnameV1 + "/profile/".concat(student_id, "/medical-record-visit"));
          }
        }, {
          key: "studentMedicalRecordVisitCreate",
          value: function studentMedicalRecordVisitCreate(data) {
            return this.apiService.put(this.service, this.urlTenantHostnameV1 + '/profile/medical-record-visit', data);
          }
        }, {
          key: "studentMedicalRecordUpdate",
          value: function studentMedicalRecordUpdate(student_id, data) {
            return this.apiService.patch(this.service, this.urlTenantHostnameV1 + "/profile/".concat(student_id, "/medical-record"), data);
          }
        }, {
          key: "studentSiblingCreate",
          value: function studentSiblingCreate(data) {
            return this.apiService.put(this.service, this.urlTenantHostnameV1 + '/profile/sibling', data);
          }
        }, {
          key: "studentSiblingDetail",
          value: function studentSiblingDetail(student_id) {
            return this.apiService.get(this.service, this.urlTenantHostnameV1 + "/profile/".concat(student_id, "/sibling"));
          }
        }, {
          key: "studentSiblingUpdate",
          value: function studentSiblingUpdate(student_id, data) {
            return this.apiService.patch(this.service, this.urlTenantHostnameV1 + "/profile/".concat(student_id, "/sibling"), data);
          }
        }, {
          key: "studentSiblingDelete",
          value: function studentSiblingDelete(data) {
            return this.apiService.post(this.service, this.urlTenantHostnameV1 + "/profile/sibling", data);
          }
        }, {
          key: "studentSchoolHistoryDetail",
          value: function studentSchoolHistoryDetail(student_id) {
            return this.apiService.get(this.service, this.urlTenantHostnameV1 + "/profile/".concat(student_id, "/school-history"));
          }
        }, {
          key: "studentSchoolHistoryCreate",
          value: function studentSchoolHistoryCreate(data) {
            return this.apiService.put(this.service, this.urlTenantHostnameV1 + '/profile/school-history', data);
          }
        }, {
          key: "studentSchoolHistoryUpdate",
          value: function studentSchoolHistoryUpdate(student_id, data) {
            return this.apiService.patch(this.service, this.urlTenantHostnameV1 + "/profile/".concat(student_id, "/school-history"), data);
          }
        }, {
          key: "photoUploadPreview",
          value: function photoUploadPreview(data) {
            return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/photo/upload/preview', data);
          }
        }, {
          key: "photoUploadSubmit",
          value: function photoUploadSubmit(data) {
            return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/photo/upload/submit', data);
          }
        }]);
      }();

      _StudentDataService.ɵfac = function StudentDataService_Factory(t) {
        return new (t || _StudentDataService)(_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵinject"](_api_service__WEBPACK_IMPORTED_MODULE_1__.ApiService), _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵinject"](_utils_config_service__WEBPACK_IMPORTED_MODULE_2__.ConfigService), _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_8__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵinject"](_auth_service__WEBPACK_IMPORTED_MODULE_3__.AuthService));
      };

      _StudentDataService.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineInjectable"]({
        token: _StudentDataService,
        factory: _StudentDataService.ɵfac,
        providedIn: 'root'
      });
      /***/
    },

    /***/
    29789:
    /*!*****************************************************************************************************************************!*\
      !*** ./src/app/@core/components/admission-candidate-allow-generate-nis/admission-candidate-allow-generate-nis.component.ts ***!
      \*****************************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AdmissionCandidateAllowGenerateNisComponent": function AdmissionCandidateAllowGenerateNisComponent() {
          return (
            /* binding */
            _AdmissionCandidateAllowGenerateNisComponent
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


      var _data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../data/code */
      93605);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! sweetalert2 */
      3420);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_1__);
      /* harmony import */


      var _core_data_page__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../@core/data/page */
      63784);
      /* harmony import */


      var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! @swimlane/ngx-datatable */
      85297);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _api_admission_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../api/admission.service */
      78891);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! @ng-bootstrap/ng-bootstrap */
      72075);
      /* harmony import */


      var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../@theme/components/status-loading/status-loading.component */
      43107);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);

      var _c0 = ["modalAllowGenerateNis"];
      var _c1 = ["tableAdmissionFeeTransactionList"];

      function AdmissionCandidateAllowGenerateNisComponent_ng_template_0_div_15_ng_container_27_tr_1_Template(rf, ctx) {
        if (rf & 1) {
          var _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](1, "td", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](2, "nb-checkbox", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("checkedChange", function AdmissionCandidateAllowGenerateNisComponent_ng_template_0_div_15_ng_container_27_tr_1_Template_nb_checkbox_checkedChange_2_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r10);

            var index_r8 = restoredCtx.index;

            var ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](4);

            return ctx_r9.onCheckColumn($event, index_r8);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](3, "td", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](5, "td", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](7, "td", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](9, "td", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](11, "td", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](12);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](13, "currency");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](14, "td", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](15);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](16, "currency");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var feeRelation_r7 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("checked", feeRelation_r7.is_checked);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](feeRelation_r7.candidate_name);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](feeRelation_r7.school_location_name);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](feeRelation_r7.school_level_name);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](feeRelation_r7.fee_name);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind4"](13, 7, feeRelation_r7.total_amount, "IDR ", true, "1.0-0"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind4"](16, 12, feeRelation_r7.total_paid, "IDR ", true, "1.0-0"), " ");
        }
      }

      function AdmissionCandidateAllowGenerateNisComponent_ng_template_0_div_15_ng_container_27_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](1, AdmissionCandidateAllowGenerateNisComponent_ng_template_0_div_15_ng_container_27_tr_1_Template, 17, 17, "tr", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngForOf", ctx_r5.feeRelations);
        }
      }

      function AdmissionCandidateAllowGenerateNisComponent_ng_template_0_div_15_Template(rf, ctx) {
        if (rf & 1) {
          var _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](1, "table", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](2, "colgroup");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](3, "col");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](4, "col");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](5, "col");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](6, "col");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](7, "col", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](8, "col");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](9, "col");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](10, "thead", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](11, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](12, "th", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](13, "nb-checkbox", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("checkedChange", function AdmissionCandidateAllowGenerateNisComponent_ng_template_0_div_15_Template_nb_checkbox_checkedChange_13_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r12);

            var ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);

            return ctx_r11.onCheckAllColumn($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](14, "th", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](15, "Name Of Payment");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](16, "th", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](17, "School Location");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](18, "th", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](19, "School Level");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](20, "th", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](21, "Fee Name Paid");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](22, "th", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](23, "Total Amount");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](24, "th", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](25, "Total Paid Amount");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](26, "tbody", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](27, AdmissionCandidateAllowGenerateNisComponent_ng_template_0_div_15_ng_container_27_Template, 2, 1, "ng-container", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](13);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("checked", ctx_r4.allColumnChecked);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](14);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r4.feeRelations);
        }
      }

      function AdmissionCandidateAllowGenerateNisComponent_ng_template_0_Template(rf, ctx) {
        if (rf & 1) {
          var _r14 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](1, "div", 2);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](2, "h5", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](5, "button", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function AdmissionCandidateAllowGenerateNisComponent_ng_template_0_Template_button_click_5_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r14);

            var ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();

            return ctx_r13.closeModal();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](6, "span", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](7, "\xD7");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](8, "div", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](9, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](10, "div", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](11, "label", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](12, "Payment Detail");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](13, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](14, "skr-status-loading", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](15, AdmissionCandidateAllowGenerateNisComponent_ng_template_0_div_15_Template, 28, 2, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](16, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](17, "div", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](18, "div", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](19, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](20, "button", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function AdmissionCandidateAllowGenerateNisComponent_ng_template_0_Template_button_click_20_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r14);

            var ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();

            return ctx_r15.closeModal();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](21);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](22, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](23, "button", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function AdmissionCandidateAllowGenerateNisComponent_ng_template_0_Template_button_click_23_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r14);

            var ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();

            return ctx_r16.candidatesAllowGenerateNis();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](24);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](25, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](4, 8, "Generate NIS"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("show", ctx_r1.loading.payment);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx_r1.loading.payment);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("disabled", ctx_r1.loading.page);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](22, 10, "main.close"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("disabled", !ctx_r1.isAllowSubmit || ctx_r1.loading.page)("nbSpinner", ctx_r1.loading.page);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](25, 12, "main.submit"), " ");
        }
      }

      var _AdmissionCandidateAllowGenerateNisComponent = /*#__PURE__*/function () {
        function _AdmissionCandidateAllowGenerateNisComponent(admissionService, toastr, ref, modal, formBuilder) {
          _classCallCheck(this, _AdmissionCandidateAllowGenerateNisComponent);

          this.admissionService = admissionService;
          this.toastr = toastr;
          this.ref = ref;
          this.modal = modal;
          this.formBuilder = formBuilder;
          this.open = false;
          this.isFinalPayment = false;
          this.confirmation = false;
          this.registrationOnly = false;
          this.academicYear = null;
          this.schoolLevelId = null;
          this.schoolLocationId = null;
          this.batchId = null;
          this.close = new _angular_core__WEBPACK_IMPORTED_MODULE_5__.EventEmitter();
          this.confirmed = new _angular_core__WEBPACK_IMPORTED_MODULE_5__.EventEmitter();
          this.search = new _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormControl(null);
          this.pageParam = new _core_data_page__WEBPACK_IMPORTED_MODULE_2__.PageParam({
            sorts: [{
              prop: 'school_location_name',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_7__.SortDirection.asc
            }, {
              prop: 'batch_name',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_7__.SortDirection.asc
            }, {
              prop: 'start_datetime',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_7__.SortDirection.asc
            }, {
              prop: 'end_datetime',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_7__.SortDirection.asc
            }]
          });
          this.subscription = {
            confirmation: null,
            payment: null,
            "delete": null,
            table: null,
            save: null,
            detail: null,
            search: null
          };
          this.error = null;
          this.items = {
            hide: false,
            fee_relation: [],
            final_payment: [],
            registration_payment: [],
            total_final_payment: 0,
            total_remaining: 0
          };
          this.loading = {
            confirmation: false,
            payment: false,
            "delete": {},
            table: false,
            save: false,
            detail: false,
            page: false
          };
          this.isPaymentGateway = false;
          this.feeRelations = [];
          this.rows = [];
          this.cache = {};
          this.sortType = _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_7__.SortType;
          this.row = null;
          this.allColumnChecked = false;
          this.isAllowSubmit = false;
        }

        return _createClass(_AdmissionCandidateAllowGenerateNisComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {}
        }, {
          key: "ngOnChanges",
          value: function ngOnChanges(changes) {
            if (changes.open && changes.open.currentValue) {
              this.initModal();
              this.getCandidatePaymentDetail();
            }
          }
        }, {
          key: "closeModal",
          value: function closeModal() {
            this.close.emit(true);
            this.modal.dismissAll();
          }
        }, {
          key: "initModal",
          value: function initModal() {
            this.allColumnChecked = false;
            this.isAllowSubmit = false;
            this.modalRef = this.modal.open(this.modalAllowGenerateNis, {
              size: 'xl',
              centered: true,
              backdrop: 'static',
              keyboard: false
            });
          }
        }, {
          key: "getCandidatePaymentDetail",
          value: function getCandidatePaymentDetail() {
            var _this10 = this;

            if (this.subscription.payment) {
              this.subscription.payment.unsubscribe();
            }

            this.loading.payment = true;
            this.subscription.payment = this.admissionService.admissionFeeTransactionsV2({
              academic_year: this.academicYear || null,
              school_level_id: this.schoolLevelId || null,
              school_location_id: this.schoolLocationId || null,
              batch_id: this.batchId || null
            }).subscribe(function (i) {
              if (i.status) {
                _this10.feeRelations = i.data;
              } else {
                _this10.error = i.message;

                _this10.toastr.danger(i.message, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this10.loading.payment = false;

              _this10.ref.detectChanges();
            }, function (err) {
              _this10.toastr.danger(_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this10.loading.payment = false;

              _this10.ref.detectChanges();
            });
          }
        }, {
          key: "onCheckAllColumn",
          value: function onCheckAllColumn(event) {
            try {
              if (this.feeRelations.length > 0) {
                this.feeRelations.forEach(function (i) {
                  return i.is_checked = event;
                });
                this.allColumnChecked = event;
                this.isAllowSubmit = event;
                this.ref.detectChanges();
              }
            } catch (err) {
              console.error(err);
              this.toastr.danger(err);
            }
          }
        }, {
          key: "onCheckColumn",
          value: function onCheckColumn(event, index) {
            var _this11 = this;

            try {
              var j = 0;
              this.feeRelations.forEach(function (i) {
                if (j === index) {
                  i.is_checked = event;
                  _this11.isAllowSubmit = true;
                }

                j++;
              });

              if (!event) {
                var anyChecked = false;
                this.feeRelations.forEach(function (i) {
                  if (i.is_checked) {
                    anyChecked = true;
                  }
                });

                if (!anyChecked) {
                  this.isAllowSubmit = false;
                }
              }

              this.ref.detectChanges();
            } catch (err) {
              console.error(err);
              this.toastr.danger(err);
            }
          }
        }, {
          key: "candidatesAllowGenerateNis",
          value: function candidatesAllowGenerateNis() {
            var _this12 = this;

            this.loading.page = true;
            this.ref.detectChanges();
            sweetalert2__WEBPACK_IMPORTED_MODULE_1___default().fire({
              icon: 'warning',
              title: 'Information',
              text: 'Are you sure to allow this candidates to be generated NIS?',
              showCancelButton: true,
              confirmButtonText: 'Yes',
              allowOutsideClick: false,
              reverseButtons: true
            }).then(function (result) {
              return (0, tslib__WEBPACK_IMPORTED_MODULE_8__.__awaiter)(_this12, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
                var _this13 = this;

                return _regeneratorRuntime().wrap(function _callee$(_context) {
                  while (1) switch (_context.prev = _context.next) {
                    case 0:
                      if (result.isConfirmed) {
                        this.admissionService.candidatesAllowGenerateNIS(this.feeRelations).subscribe(function (res) {
                          if (res.status) {
                            _this13.toastr.success(_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.data_saved, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);

                            _this13.close.emit(true);

                            _this13.confirmed.emit(true);

                            _this13.modal.dismissAll();
                          } else {
                            _this13.toastr.danger(res.message, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                          }

                          _this13.loading.page = false;

                          _this13.ref.detectChanges();
                        }, function (err) {
                          _this13.loading.page = false;

                          _this13.toastr.danger(_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

                          _this13.ref.detectChanges();
                        });
                      }

                    case 1:
                    case "end":
                      return _context.stop();
                  }
                }, _callee, this);
              }));
            });
          }
        }]);
      }();

      _AdmissionCandidateAllowGenerateNisComponent.ɵfac = function AdmissionCandidateAllowGenerateNisComponent_Factory(t) {
        return new (t || _AdmissionCandidateAllowGenerateNisComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_api_admission_service__WEBPACK_IMPORTED_MODULE_3__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_5__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_10__.NgbModal), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormBuilder));
      };

      _AdmissionCandidateAllowGenerateNisComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({
        type: _AdmissionCandidateAllowGenerateNisComponent,
        selectors: [["skr-admission-candidate-allow-generate-nis"]],
        viewQuery: function AdmissionCandidateAllowGenerateNisComponent_Query(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵviewQuery"](_c0, 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵviewQuery"](_c1, 5);
          }

          if (rf & 2) {
            var _t;

            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵloadQuery"]()) && (ctx.modalAllowGenerateNis = _t.first);
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵloadQuery"]()) && (ctx.table = _t.first);
          }
        },
        inputs: {
          open: "open",
          isFinalPayment: "isFinalPayment",
          confirmation: "confirmation",
          registrationOnly: "registrationOnly",
          academicYear: "academicYear",
          schoolLevelId: "schoolLevelId",
          schoolLocationId: "schoolLocationId",
          batchId: "batchId"
        },
        outputs: {
          close: "close",
          confirmed: "confirmed"
        },
        features: [_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵNgOnChangesFeature"]],
        decls: 2,
        vars: 0,
        consts: [["modalAllowGenerateNis", ""], [1, "modal-content"], [1, "modal-header"], [1, "modal-title"], ["aria-label", "Close", "type", "button", 1, "close", 3, "click"], ["aria-hidden", "true"], [1, "modal-body"], [1, "row"], [1, "col-md-12"], [1, "label", "font-weight-bold"], [1, "mt-3", 3, "show"], ["class", "table-responsive overflow-hidden", 4, "ngIf"], [1, "modal-footer"], [1, "row", "mt-3"], [1, "form-group", "float-right"], ["nbButton", "", "status", "danger", "type", "button", 1, "mr-3", 3, "disabled", "click"], ["nbButton", "", "nbSpinnerStatus", "success", "status", "success", "type", "submit", 3, "disabled", "nbSpinner", "click"], [1, "table-responsive", "overflow-hidden"], [1, "table", "table-bordered"], [2, "width", "20%"], [1, "text-center", "thead-dark"], [2, "vertical-align", "middle", "text-align", "center"], [3, "checked", "checkedChange"], [1, "text-center"], [4, "ngIf"], [4, "ngFor", "ngForOf"]],
        template: function AdmissionCandidateAllowGenerateNisComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](0, AdmissionCandidateAllowGenerateNisComponent_ng_template_0_Template, 26, 14, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplateRefExtractor"]);
          }
        },
        directives: [_theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_4__.StatusLoadingComponent, _angular_common__WEBPACK_IMPORTED_MODULE_11__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbSpinnerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbCheckboxComponent, _angular_common__WEBPACK_IMPORTED_MODULE_11__.NgForOf],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_12__.TranslatePipe, _angular_common__WEBPACK_IMPORTED_MODULE_11__.CurrencyPipe],
        styles: [".ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    62443:
    /*!**************************************************************************************************************************!*\
      !*** ./src/app/@core/components/admission-candidate-allow-generate-nis/admission-candidate-allow-generate-nis.module.ts ***!
      \**************************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AdmissionCandidateAllowGenerateNisModule": function AdmissionCandidateAllowGenerateNisModule() {
          return (
            /* binding */
            _AdmissionCandidateAllowGenerateNisModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _api_admission_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../api/admission.service */
      78891);
      /* harmony import */


      var _admission_candidate_allow_generate_nis_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ./admission-candidate-allow-generate-nis.component */
      29789);
      /* harmony import */


      var _theme_theme_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../@theme/theme.module */
      1230);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var _AdmissionCandidateAllowGenerateNisModule = /*#__PURE__*/_createClass(function _AdmissionCandidateAllowGenerateNisModule() {
        _classCallCheck(this, _AdmissionCandidateAllowGenerateNisModule);
      });

      _AdmissionCandidateAllowGenerateNisModule.ɵfac = function AdmissionCandidateAllowGenerateNisModule_Factory(t) {
        return new (t || _AdmissionCandidateAllowGenerateNisModule)();
      };

      _AdmissionCandidateAllowGenerateNisModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineNgModule"]({
        type: _AdmissionCandidateAllowGenerateNisModule
      });
      _AdmissionCandidateAllowGenerateNisModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjector"]({
        providers: [_api_admission_service__WEBPACK_IMPORTED_MODULE_0__.AdmissionService],
        imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_6__.NbButtonModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_6__.NbSpinnerModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_6__.NbCheckboxModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_6__.NbRadioModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_6__.NbDatepickerModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_6__.NbInputModule, _theme_theme_module__WEBPACK_IMPORTED_MODULE_2__.ThemeModule]]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsetNgModuleScope"](_AdmissionCandidateAllowGenerateNisModule, {
          declarations: [_admission_candidate_allow_generate_nis_component__WEBPACK_IMPORTED_MODULE_1__.AdmissionCandidateAllowGenerateNisComponent],
          imports: [_angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_6__.NbButtonModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_6__.NbSpinnerModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_6__.NbCheckboxModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_6__.NbRadioModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_6__.NbDatepickerModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_6__.NbInputModule, _theme_theme_module__WEBPACK_IMPORTED_MODULE_2__.ThemeModule],
          exports: [_admission_candidate_allow_generate_nis_component__WEBPACK_IMPORTED_MODULE_1__.AdmissionCandidateAllowGenerateNisComponent]
        });
      })();
      /***/

    },

    /***/
    21212:
    /*!*****************************************************************************************************************!*\
      !*** ./src/app/@core/components/admission-candidate-generate-nis/admission-candidate-generate-nis.component.ts ***!
      \*****************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AdmissionCandidateGenerateNisComponent": function AdmissionCandidateGenerateNisComponent() {
          return (
            /* binding */
            _AdmissionCandidateGenerateNisComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! tslib */
      65353);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../data/code */
      93605);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! sweetalert2 */
      3420);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_1__);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! rxjs/operators */
      37299);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _api_admission_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../api/admission.service */
      78891);
      /* harmony import */


      var _api_auth_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../api/auth.service */
      20586);
      /* harmony import */


      var _api_tenant_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../api/tenant.service */
      45737);
      /* harmony import */


      var _api_student_data_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../api/student-data.service */
      15366);
      /* harmony import */


      var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
      /*! @ng-bootstrap/ng-bootstrap */
      72075);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../@theme/components/select-options/academic-year/academic-year.component */
      51266);
      /* harmony import */


      var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.component */
      23414);
      /* harmony import */


      var _select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! ../select-batch/select-batch.component */
      35860);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! ../../../@theme/components/status-loading/status-loading.component */
      43107);
      /* harmony import */


      var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(
      /*! @ng-select/ng-select */
      21499);

      var _c0 = ["modalGenerateNis"];
      var _c1 = ["modalGenerateNisProgress"];

      function AdmissionCandidateGenerateNisComponent_ng_template_0_div_29_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](1, "nb-alert", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("textContent", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 1, "other.menu_admission.admission_report.academic_year_validation").concat("!"));
        }
      }

      function AdmissionCandidateGenerateNisComponent_ng_template_0_div_30_tr_22_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "td", 52);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "skr-status-loading", 53);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("show", ctx_r12.loading.list);
        }
      }

      function AdmissionCandidateGenerateNisComponent_ng_template_0_div_30_ng_container_23_ng_container_1_tr_1_Template(rf, ctx) {
        if (rf & 1) {
          var _r20 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "nb-checkbox", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("checkedChange", function AdmissionCandidateGenerateNisComponent_ng_template_0_div_30_ng_container_23_ng_container_1_tr_1_Template_nb_checkbox_checkedChange_2_listener($event) {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r20);

            var index_r18 = restoredCtx.index;

            var ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](5);

            return ctx_r19.onCheckCandidate($event, index_r18);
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

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](9, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](11, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](12);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](13, "date");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var candidate_r17 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("checked", candidate_r17.checked);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](candidate_r17.school_location_name);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](candidate_r17.form_number);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](candidate_r17.candidate_name);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](candidate_r17.gender);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind2"](13, 6, candidate_r17.date_of_birth, "dd LLLL yyyy"));
        }
      }

      function AdmissionCandidateGenerateNisComponent_ng_template_0_div_30_ng_container_23_ng_container_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](1, AdmissionCandidateGenerateNisComponent_ng_template_0_div_30_ng_container_23_ng_container_1_tr_1_Template, 14, 9, "tr", 54);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngForOf", ctx_r14.candidates);
        }
      }

      function AdmissionCandidateGenerateNisComponent_ng_template_0_div_30_ng_container_23_ng_container_2_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "td", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](4, 1, "other.menu_admission.ppdb_registration_parent.no_candidates_found"), " ");
        }
      }

      function AdmissionCandidateGenerateNisComponent_ng_template_0_div_30_ng_container_23_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](1, AdmissionCandidateGenerateNisComponent_ng_template_0_div_30_ng_container_23_ng_container_1_Template, 2, 1, "ng-container", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](2, AdmissionCandidateGenerateNisComponent_ng_template_0_div_30_ng_container_23_ng_container_2_Template, 5, 3, "ng-container", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r13.candidates && ctx_r13.candidates.length > 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r13.candidates && ctx_r13.candidates.length === 0);
        }
      }

      function AdmissionCandidateGenerateNisComponent_ng_template_0_div_30_Template(rf, ctx) {
        if (rf & 1) {
          var _r22 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "table", 48);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "thead", 49);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](4, "th");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "nb-checkbox", 50);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("checkedChange", function AdmissionCandidateGenerateNisComponent_ng_template_0_div_30_Template_nb_checkbox_checkedChange_5_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r22);

            var ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

            return ctx_r21.onCheckAllCandidate($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "th");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](8, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](9, "th");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](11, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](12, "th");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](14, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](15, "th");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](16);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](17, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](18, "th");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](19);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](20, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](21, "tbody", 51);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](22, AdmissionCandidateGenerateNisComponent_ng_template_0_div_30_tr_22_Template, 3, 1, "tr", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](23, AdmissionCandidateGenerateNisComponent_ng_template_0_div_30_ng_container_23_Template, 3, 2, "ng-container", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("checked", ctx_r7.allCandidateChecked)("disabled", ctx_r7.candidates && ctx_r7.candidates.length === 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](8, 9, "other.menu_admission.test_score.school_location"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](11, 11, "other.menu_admission.candidate.generate_nis.form_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](14, 13, "other.menu_admission.candidate.generate_nis.candidate_name"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](17, 15, "other.menu_admission.candidate.generate_nis.gender"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](20, 17, "other.menu_admission.candidate.generate_nis.date_of_birth"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r7.loading.list);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", !ctx_r7.loading.list);
        }
      }

      function AdmissionCandidateGenerateNisComponent_ng_template_0_div_55_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "div", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "div", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "label", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](5, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "div", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](7, "input", 58);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](8, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](5, 2, "other.menu_admission.candidate.generate_nis.format"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](8, 4, "other.menu_admission.candidate.generate_nis.format"));
        }
      }

      function AdmissionCandidateGenerateNisComponent_ng_template_0_div_56_skr_select_academic_year_13_Template(rf, ctx) {
        if (rf & 1) {
          var _r26 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "skr-select-academic-year", 74);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("academicYearChanged", function AdmissionCandidateGenerateNisComponent_ng_template_0_div_56_skr_select_academic_year_13_Template_skr_select_academic_year_academicYearChanged_0_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r26);

            var ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);

            return ctx_r25.onChangeAcademicYearGenerateFormatTrue($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("localStorageName", "academic_year_generate_format_true");
        }
      }

      function AdmissionCandidateGenerateNisComponent_ng_template_0_div_56_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "div", 59);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "div", 60);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "div", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](4, "label", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](6, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](7, "div", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](8, "input", 62);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](10, "div", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](11, "ng-select", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](12, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](13, AdmissionCandidateGenerateNisComponent_ng_template_0_div_56_skr_select_academic_year_13_Template, 1, 1, "skr-select-academic-year", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](14, "div", 65);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](15, "div", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](16, "label", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](17);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](18, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](19, "div", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](20, "input", 62);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](21, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](22, "div", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](23, "input", 66);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("keydown", function AdmissionCandidateGenerateNisComponent_ng_template_0_div_56_Template_input_keydown_23_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](24, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](25, "nb-datepicker", 67, 68);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](27, "div", 69);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](28, "div", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](29, "label", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](30);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](31, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](32, "div", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](33, "input", 62);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](34, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](35, "div", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](36, "input", 70);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](37, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](38, "div", 71);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](39, "div", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](40, "label", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](41);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](42, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](43, "span", 72);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](44, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](45, "div", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](46, "input", 62);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](47, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](48, "div", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](49, "input", 73);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](50, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var _r24 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵreference"](26);

          var ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](6, 15, "other.menu_admission.candidate.generate_nis.year"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](9, 17, "other.menu_admission.candidate.generate_nis.position"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("items", ctx_r9.years)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](12, 19, "other.menu_admission.candidate.generate_nis.select_year"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r9.candidateForm.get("setting_format").get("year").get("year").value === "Academic Year");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](18, 21, "other.menu_admission.candidate.generate_nis.join_date"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](21, 23, "other.menu_admission.candidate.generate_nis.position"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("nbDatepicker", _r24)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](24, 25, "other.menu_admission.candidate.generate_nis.input_join_date"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](31, 27, "other.menu_admission.candidate.generate_nis.serial_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](34, 29, "other.menu_admission.candidate.generate_nis.position"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](37, 31, "other.menu_admission.candidate.generate_nis.input_serial_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](42, 33, "other.menu_admission.candidate.generate_nis.start_number"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](47, 35, "other.menu_admission.candidate.generate_nis.position"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](50, 37, "other.menu_admission.candidate.generate_nis.input_start_number"));
        }
      }

      function AdmissionCandidateGenerateNisComponent_ng_template_0_div_88_tr_22_ng_container_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var candidate_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]().$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](candidate_r29.generated_nis);
        }
      }

      function AdmissionCandidateGenerateNisComponent_ng_template_0_div_88_tr_22_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "td", 76);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](4, AdmissionCandidateGenerateNisComponent_ng_template_0_div_88_tr_22_ng_container_4_Template, 2, 1, "ng-container", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var candidate_r29 = ctx.$implicit;

          var ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](candidate_r29.candidate_name);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("nbSpinner", ctx_r28.loading.generateNisPreview);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", !ctx_r28.loading.generateNisPreview);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](candidate_r29.generated_username);
        }
      }

      function AdmissionCandidateGenerateNisComponent_ng_template_0_div_88_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "div", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](5, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](7, "div", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](8, "div", 75);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](9, "table", 48);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](10, "thead", 49);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](11, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](12, "th");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](14, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](15, "th");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](16);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](17, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](18, "th");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](19);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](20, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](21, "tbody", 51);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](22, AdmissionCandidateGenerateNisComponent_ng_template_0_div_88_tr_22_Template, 7, 4, "tr", 54);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](5, 5, "other.menu_admission.candidate.generate_nis.generated_student_id"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](14, 7, "other.menu_admission.candidate.generate_nis.candidate_name"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](17, 9, "other.menu_admission.candidate.generate_nis.generated_nis"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](20, 11, "other.menu_admission.candidate.generate_nis.generated_username"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngForOf", ctx_r10.selectedCandidates);
        }
      }

      function AdmissionCandidateGenerateNisComponent_ng_template_0_div_89_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "div", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "div", 77);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](4, "label", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](6, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](7, "div", 77);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](8, "input", 66);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("keydown", function AdmissionCandidateGenerateNisComponent_ng_template_0_div_89_Template_input_keydown_8_listener() {
            return false;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](10, "nb-datepicker", 67, 78);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var _r33 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵreference"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](6, 3, "other.menu_admission.candidate.generate_nis.please_select_join_date"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("nbDatepicker", _r33)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](9, 5, "other.menu_admission.candidate.generate_nis.input_join_date_here"));
        }
      }

      function AdmissionCandidateGenerateNisComponent_ng_template_0_Template(rf, ctx) {
        if (rf & 1) {
          var _r36 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "div", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "h5", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "button", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function AdmissionCandidateGenerateNisComponent_ng_template_0_Template_button_click_5_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r36);

            var d_r5 = restoredCtx.dismiss;

            var ctx_r35 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

            d_r5("dismiss");
            return ctx_r35.closeModal();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "span", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](7, "\xD7");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](8, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](9, "div", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](10, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](11, "skr-select-academic-year", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("academicYearChanged", function AdmissionCandidateGenerateNisComponent_ng_template_0_Template_skr_select_academic_year_academicYearChanged_11_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r36);

            var ctx_r37 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

            return ctx_r37.onChangeAcademicYear($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](12, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](13, "skr-select-school-level-and-location-filtered", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("schoolLevelAndLocationChanged", function AdmissionCandidateGenerateNisComponent_ng_template_0_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_13_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r36);

            var ctx_r38 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

            return ctx_r38.onChangeSchoolLevelAndLocation($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](14, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](15, "skr-select-batch", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("batchChanged", function AdmissionCandidateGenerateNisComponent_ng_template_0_Template_skr_select_batch_batchChanged_15_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r36);

            var ctx_r39 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

            return ctx_r39.onChangeBatch($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](16, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](17, "div", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](18, "nb-form-field", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](19, "input", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](20, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](21, "button", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](22, "nb-icon", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](23, "div", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](24, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](25, "div", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](26, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](27);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](28, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](29, AdmissionCandidateGenerateNisComponent_ng_template_0_div_29_Template, 3, 3, "div", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](30, AdmissionCandidateGenerateNisComponent_ng_template_0_div_30_Template, 24, 19, "div", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](31, "div", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](32, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](33, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](34, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](35);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](36, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](37, "div", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](38, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](39);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](40, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](41, "nb-radio-group", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](42, "nb-radio", 28);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("valueChange", function AdmissionCandidateGenerateNisComponent_ng_template_0_Template_nb_radio_valueChange_42_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r36);

            var ctx_r40 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

            return ctx_r40.onCheckFormat($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](43);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](44, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](45, "nb-radio", 28);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("valueChange", function AdmissionCandidateGenerateNisComponent_ng_template_0_Template_nb_radio_valueChange_45_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r36);

            var ctx_r41 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

            return ctx_r41.onCheckFormat($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](46);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](47, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](48, "div", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](49, "div", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](50, "div", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](51, "span", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](52);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](53, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](54, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](55, AdmissionCandidateGenerateNisComponent_ng_template_0_div_55_Template, 9, 6, "div", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](56, AdmissionCandidateGenerateNisComponent_ng_template_0_div_56_Template, 51, 39, "div", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](57, "div", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](58, "label", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](59);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](60, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](61, "div", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](62, "nb-checkbox", 33);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("checkedChange", function AdmissionCandidateGenerateNisComponent_ng_template_0_Template_nb_checkbox_checkedChange_62_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r36);

            var ctx_r42 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

            return ctx_r42.getMaximumUsername();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](63);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](64, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](65, "div", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](66, "div", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](67, "label", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](68);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](69, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](70, "div", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](71, "input", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](72, "div", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](73, "label", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](74);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](75, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](76, "div", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](77, "div", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](78, "label", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](79);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](80, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](81, "div", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](82, "input", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](83, "div", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](84, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](85, "button", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function AdmissionCandidateGenerateNisComponent_ng_template_0_Template_button_click_85_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r36);

            var ctx_r43 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

            return ctx_r43.onClickGenerateData();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](86);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](87, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](88, AdmissionCandidateGenerateNisComponent_ng_template_0_div_88_Template, 23, 13, "div", 42);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](89, AdmissionCandidateGenerateNisComponent_ng_template_0_div_89_Template, 12, 7, "div", 42);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](90, "div", 43);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](91, "div", 44);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](92, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](93, "button", 45);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function AdmissionCandidateGenerateNisComponent_ng_template_0_Template_button_click_93_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r36);

            var ctx_r44 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

            return ctx_r44.onGenerateNis();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](94);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](95, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("formGroup", ctx_r1.candidateForm);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("nbSpinner", ctx_r1.loading.submit);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](4, 45, "other.menu_admission.candidate.generate_nis.title"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("nbSpinner", ctx_r1.loading.submit);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("isDisabled", !ctx_r1.academicYear)("academicYear", ctx_r1.academicYear)("usingLocalStorage", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("academicYear", ctx_r1.academicYear)("isDisabled", !ctx_r1.schoolLocationId)("schoolLevelId", ctx_r1.schoolLevelId)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](16, 47, "other.menu_admission.test_schedule.add.all_registration_batch"))("isUsedForRead", true)("schoolLocationId", ctx_r1.schoolLocationId)("usingLocalStorage", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](20, 49, "other.menu_admission.batch.list.search"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("formControl", ctx_r1.search);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("icon", "search-outline");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵattribute"]("aria-label", "search data  ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](28, 51, "other.menu_admission.candidate.generate_nis.select_candidate"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", !ctx_r1.academicYear);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r1.academicYear);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](36, 53, "other.menu_admission.candidate.generate_nis.setting_student_id"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](40, 55, "other.menu_admission.candidate.generate_nis.generate_format"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("value", true);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](44, 57, "other.menu_admission.candidate.generate_nis.use_setting_format"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("value", false);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](47, 59, "other.menu_admission.candidate.generate_nis.use_custom_format"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](ctx_r1.candidateForm.controls["generate_format"].value === true ? _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](53, 61, "other.menu_admission.candidate.generate_nis.setting_format") : _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](54, 63, "other.menu_admission.candidate.generate_nis.custom_format"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r1.candidateForm.controls["generate_format"].value === false);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r1.candidateForm.controls["generate_format"].value === true);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("nbSpinner", ctx_r1.loading.username);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](60, 65, "other.menu_admission.candidate.generate_nis.generate_username"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](64, 67, "other.menu_admission.candidate.generate_nis.generate_by_school"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](69, 69, "other.menu_admission.candidate.generate_nis.username"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", ctx_r1.placeholder.username);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](75, 71, "other.menu_admission.candidate.generate_nis.generate_password"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](80, 73, "other.menu_admission.candidate.generate_nis.password_format"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("placeholder", ctx_r1.placeholder.password);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("disabled", !ctx_r1.canGenerate());

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](87, 75, "other.menu_admission.candidate.generate_nis.generate_data"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r1.candidateForm.controls["generate_data"].value && ctx_r1.selectedCandidates.length > 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r1.candidateForm.controls["generate_data"].value);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("nbSpinner", ctx_r1.loading.submit)("disabled", ctx_r1.candidateForm.invalid || !ctx_r1.candidateForm.controls["join_date"].value || ctx_r1.selectedCandidates.length === 0 || ctx_r1.loading.submit);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](95, 77, "main.save"), " ");
        }
      }

      var _c2 = function _c2(a0, a1) {
        return {
          current: a0,
          total: a1
        };
      };

      function AdmissionCandidateGenerateNisComponent_ng_template_2_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 79);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "div", 80);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "p", 81);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](5, "nb-progress-bar", 82);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind2"](4, 3, "other.menu_admission.candidate.generate_nis.processing_batches", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpureFunction2"](6, _c2, ctx_r3.generateNisProgress.current, ctx_r3.generateNisProgress.total)), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("value", ctx_r3.generateNisProgressPercent)("displayValue", true);
        }
      }

      var _AdmissionCandidateGenerateNisComponent = /*#__PURE__*/function () {
        function _AdmissionCandidateGenerateNisComponent(toastr, admissionService, authService, tenantService, studentService, modal, ref, translate) {
          _classCallCheck(this, _AdmissionCandidateGenerateNisComponent);

          this.toastr = toastr;
          this.admissionService = admissionService;
          this.authService = authService;
          this.tenantService = tenantService;
          this.studentService = studentService;
          this.modal = modal;
          this.ref = ref;
          this.translate = translate;
          this.academicYear = null;
          this.schoolLevelId = null;
          this.schoolLocationId = null;
          this.schoolLocationName = null;
          this.batchId = null;
          this.open = false;
          this.currentStatus = 'nis_waiting';
          this.close = new _angular_core__WEBPACK_IMPORTED_MODULE_10__.EventEmitter();
          this.search = new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null);
          this.FIRSTNAME_SECONDNAME = 'firstname_secondname';
          this.loading = {
            list: false,
            submit: false,
            username: false,
            nis: false,
            me: false,
            generateNisPreview: false
          };
          this.subscription = {
            list: null,
            submit: null,
            username: null,
            nis: null,
            me: null,
            generateNisPreview: null,
            search: null
          };
          this.years = ["Current Year (4 Char - ".concat(new Date().getFullYear(), ")"), "Current Year (2 Char - ".concat(new Date().getFullYear().toString().substr(2, 3), ")"), "Academic Year"];
          this.allCandidateChecked = false;
          this.candidates = [];
          this.generatedPassword = null;
          this.selectedCandidates = [];
          this.placeholder = {
            username: null,
            password: null
          };
          this.keys = null;
          this.generateNisProgress = {
            current: 0,
            total: 0
          };
          this.GENERATE_NIS_CHUNK_SIZE = 15;
        }

        return _createClass(_AdmissionCandidateGenerateNisComponent, [{
          key: "generateNisProgressPercent",
          get: function get() {
            if (!this.generateNisProgress.total) {
              return 0;
            }

            return Math.round(this.generateNisProgress.current / this.generateNisProgress.total * 100);
          }
        }, {
          key: "ngOnInit",
          value: function ngOnInit() {
            this.filter();
          }
        }, {
          key: "filter",
          value: function filter() {
            var _this14 = this;

            if (this.subscription.search) {
              this.subscription.search.unsubscribe();
            }

            this.subscription.search = this.search.valueChanges.pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_12__.debounceTime)(1000)).subscribe(function (res) {
              if (_this14.academicYear) {
                _this14.getCandidates();
              }
            });
          }
        }, {
          key: "ngOnChanges",
          value: function ngOnChanges(changes) {
            if (changes.open && changes.open.currentValue) {
              this.initCandidateForm();
              this.me();

              if (this.academicYear) {
                this.getCandidates();
              }

              this.initModal();
              this.getMaximumNis();
              this.selectedCandidates = [];
              this.allCandidateChecked = false;
            }
          }
        }, {
          key: "me",
          value: function me() {
            var _this15 = this;

            this.authService.check('candidate-generate-nis').subscribe(function (res) {
              if (res.status) {
                _this15.getTenantSettings(res.data.tenant_uuid);
              } else {
                _this15.toastr.danger(res.message, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this15.ref.detectChanges();
            }, function (err) {
              _this15.toastr.danger(_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this15.ref.detectChanges();
            });
          }
        }, {
          key: "getTenantSettings",
          value: function getTenantSettings(tenantUuid) {
            var _this16 = this;

            this.tenantService.getTenantSettings({
              tenant_uuid: tenantUuid,
              keys: ['generate_username', 'generate_password', 'generate_nis', 'generate_password_custom']
            }).subscribe(function (res) {
              if (res.status) {
                _this16.keys = res.data;

                var generateUsername = _this16.keys.find(function (i) {
                  return i.key === 'generate_username';
                });

                var generatePassword = _this16.keys.find(function (i) {
                  return i.key === 'generate_password';
                });

                _this16.generatedPassword = generatePassword.value;

                _this16.candidateForm.get('generate_username').get('username').setValue(generateUsername.value);

                if (generateUsername.value === 'firstname_secondname') {
                  _this16.placeholder.username = 'Firstname and Secondname (ex: firstname_secondname)';

                  _this16.candidateForm.get('generate_username').get('username').disable();

                  _this16.candidateForm.get('generate_username').get('by_school').disable();
                } else {
                  _this16.placeholder.username = 'Custom';

                  _this16.candidateForm.get('generate_username').get('username').setValue(null);

                  _this16.candidateForm.get('generate_username').get('username').enable();

                  _this16.candidateForm.get('generate_username').get('by_school').enable();

                  _this16.getMaximumUsername();
                }

                if (generatePassword.value === 'birthdate') {
                  _this16.placeholder.password = 'Date of Birth (ex: 17 Aug 1945 = 170845)';
                } else if (generatePassword.value === 'standard') {
                  _this16.placeholder.password = 'password';
                } else if (generatePassword.value === 'custom') {
                  _this16.placeholder.password = _this16.keys.find(function (i) {
                    return i.key === 'generate_password_custom';
                  }).value || null;
                  _this16.generatedPassword = _this16.keys.find(function (i) {
                    return i.key === 'generate_password_custom';
                  }).value || null;
                }
              } else {
                _this16.toastr.danger(res.message, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this16.ref.detectChanges();
            }, function (err) {
              _this16.toastr.danger(_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this16.ref.detectChanges();
            });
          }
        }, {
          key: "closeModal",
          value: function closeModal() {
            this.modal.dismissAll();
            this.close.emit(true);
          }
        }, {
          key: "initModal",
          value: function initModal() {
            this.modalRef = this.modal.open(this.modalGenerateNis, {
              size: 'xl',
              centered: true,
              backdrop: 'static',
              keyboard: false
            });
          }
        }, {
          key: "initCandidateForm",
          value: function initCandidateForm() {
            this.candidateForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormGroup({
              generate_format: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(true, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required),
              setting_format: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormGroup({
                year: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormGroup({
                  position: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
                  year: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl("Current Year (4 Char - ".concat(new Date().getFullYear(), ")")),
                  academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null)
                }),
                join_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormGroup({
                  position: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
                  join_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null)
                }),
                serial_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormGroup({
                  position: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
                  serial_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null)
                }),
                start_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormGroup({
                  position: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required),
                  start_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required)
                })
              }),
              custom_format: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormGroup({
                format: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null)
              }),
              generate_username: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormGroup({
                by_school: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(false),
                username_label: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
                username: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null)
              }),
              generate_data: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(false),
              generate_password_label: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl({
                value: null,
                disabled: true
              }),
              generate_password: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null),
              join_date: new _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControl(null)
            });
          }
        }, {
          key: "clearForm",
          value: function clearForm() {
            this.candidateForm.reset();
            this.candidateForm.get('setting_format').reset();
            this.candidateForm.get('custom_format').reset();
            this.candidateForm.get('generated_username').reset();
            this.candidateForm.get('setting_format').get('year').reset();
            this.candidateForm.get('setting_format').get('join_date').reset();
            this.candidateForm.get('setting_format').get('serial_number').reset();
            this.candidateForm.get('setting_format').get('start_number').reset();
          }
        }, {
          key: "onCheckFormat",
          value: function onCheckFormat(item) {
            this.resetGenerateState();

            if (!item) {
              this.setCustomFormatValidators();
              this.clearSettingFormatValidators();
              return;
            }

            this.setSettingFormatValidators();
            this.clearCustomFormatValidators();
          }
        }, {
          key: "getCandidates",
          value: function getCandidates() {
            var _this17 = this;

            this.candidates = [];

            if (this.subscription.list) {
              this.subscription.list.unsubscribe();
            }

            this.loading.list = true;
            this.subscription.list = this.admissionService.candidateFilteredByStatus({
              academic_year: this.academicYear,
              school_level_id: this.schoolLevelId,
              school_location_id: this.schoolLocationId,
              batch_id: this.batchId,
              current_status: this.currentStatus,
              search: this.search.value
            }).subscribe(function (res) {
              if (res.status) {
                _this17.candidates = res.data;

                _this17.candidates.forEach(function (i) {
                  return i.checked = false;
                });
              } else {
                _this17.toastr.danger(res.message, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this17.loading.list = false;

              _this17.ref.detectChanges();
            }, function (err) {
              _this17.toastr.danger(_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this17.loading.list = false;

              _this17.ref.detectChanges();
            });
          }
        }, {
          key: "onCheckAllCandidate",
          value: function onCheckAllCandidate(item) {
            this.candidates.forEach(function (i) {
              return i.checked = item;
            });
            this.selectedCandidates = this.candidates.filter(function (i) {
              return i.checked === true;
            });
            this.allCandidateChecked = this.candidates.length === this.candidates.filter(function (i) {
              return i.checked === true;
            }).length;

            if (this.selectedCandidates.length > 0) {
              this.selectedCandidates.forEach(function (i) {
                i.generated_nis = null;
                i.generated_username = null;
              });
            }

            this.resetGenerateState();
          }
        }, {
          key: "onCheckCandidate",
          value: function onCheckCandidate(item, index) {
            this.candidates[index].checked = item;
            this.selectedCandidates = this.candidates.filter(function (i) {
              return i.checked === true;
            });
            this.allCandidateChecked = this.candidates.length === this.candidates.filter(function (i) {
              return i.checked === true;
            }).length;

            if (this.selectedCandidates.length > 0) {
              this.selectedCandidates.forEach(function (i) {
                i.generated_nis = null;
                i.generated_username = null;
              });
            }

            this.resetGenerateState();
          }
        }, {
          key: "resetGenerateState",
          value: function resetGenerateState() {
            this.candidateForm.controls['generate_data'].setValue(false);
            this.candidateForm.controls['join_date'].setValue(null);
            this.candidateForm.controls['join_date'].clearValidators();
            this.candidateForm.controls['join_date'].updateValueAndValidity();
          }
        }, {
          key: "onChangeAcademicYear",
          value: function onChangeAcademicYear(item) {
            this.academicYear = item ? item.academic_year_val : null;
            this.ref.detectChanges();
          }
        }, {
          key: "onChangeAcademicYearGenerateFormatTrue",
          value: function onChangeAcademicYearGenerateFormatTrue(item) {
            this.getSettingFormatFormGroup().get('year').get('academic_year').setValue(item ? item.academic_year_val : null);
            this.ref.detectChanges();
          }
        }, {
          key: "onChangeSchoolLevelAndLocation",
          value: function onChangeSchoolLevelAndLocation(item) {
            this.schoolLevelId = item ? item.school_level_id : null;
            this.schoolLocationId = item ? item.school_location_id : null;
            this.schoolLocationName = item ? item.school_location_name : null;
            this.ref.detectChanges();

            if (this.academicYear) {
              this.getCandidates();
            }
          }
        }, {
          key: "onChangeBatch",
          value: function onChangeBatch(item) {
            this.batchId = item ? item.batch_id : null;
            this.ref.detectChanges();

            if (this.academicYear) {
              this.getCandidates();
            }
          }
        }, {
          key: "validateStepOrder",
          value: function validateStepOrder() {
            var settingFormat = this.candidateForm.get('setting_format').value;
            var positions = Object.entries(settingFormat).filter(function (_ref) {
              var _ref2 = _slicedToArray(_ref, 2),
                  value = _ref2[1];

              return value['position'];
            }).map(function (_ref3) {
              var _ref4 = _slicedToArray(_ref3, 2),
                  value = _ref4[1];

              return value['position'];
            });
            return positions.filter(function (item, index) {
              return positions.indexOf(item) !== index;
            });
          }
        }, {
          key: "canGenerate",
          value: function canGenerate() {
            if (this.selectedCandidates.length === 0) {
              return false;
            }

            var isSettingFormat = this.candidateForm.controls['generate_format'].value;

            if (isSettingFormat) {
              var sf = this.candidateForm.get('setting_format');
              return sf.valid;
            }

            return true;
          }
        }, {
          key: "onClickGenerateData",
          value: function onClickGenerateData() {
            if (this.validateStepOrder().length > 0) {
              sweetalert2__WEBPACK_IMPORTED_MODULE_1___default().fire({
                title: 'Warning!',
                text: "Duplicated positions ".concat(this.validateStepOrder().join(', '), " !"),
                icon: 'warning',
                confirmButtonColor: '#3085d6',
                confirmButtonText: 'OK'
              });
              return;
            }

            this.candidateForm.controls['generate_data'].setValue(true);
            this.candidateForm.controls['join_date'].clearValidators();
            this.candidateForm.controls['join_date'].setValue(null);
            this.candidateForm.controls['join_date'].updateValueAndValidity();
            this.candidateForm.controls['join_date'].setValidators(_angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required);
            this.candidateForm.controls['join_date'].updateValueAndValidity();
            var format = this.candidateForm.controls['generate_format'].value;

            if (format) {
              this.generateSettingFormat();
            } else {
              this.generateCustomFormat();
            }

            this.ref.detectChanges();
          }
        }, {
          key: "getSettingFormatFormGroup",
          value: function getSettingFormatFormGroup() {
            return this.candidateForm.get('setting_format');
          }
        }, {
          key: "generateSettingFormat",
          value: function generateSettingFormat() {
            var settingFormat = this.candidateForm.controls['setting_format'].value;
            var formats = [settingFormat.year, settingFormat.join_date, settingFormat.serial_number, settingFormat.start_number];
            var positions = Object.entries(settingFormat).filter(function (_ref5) {
              var _ref6 = _slicedToArray(_ref5, 2),
                  value = _ref6[1];

              return value['position'];
            }).map(function (_ref7) {
              var _ref8 = _slicedToArray(_ref7, 2),
                  value = _ref8[1];

              return value['position'];
            });

            var uniqueSortedPositions = _toConsumableArray(new Set(positions)).sort();

            var startNumber = null;
            var convertedFormats = formats.map(function (i) {
              var value = null;

              if (i.join_date) {
                var joinDate = new Date(i.join_date);
                var year = joinDate.getFullYear().toString().substr(2, 3);
                var month = (joinDate.getMonth() + 1).toString();
                var date = joinDate.getDate();
                value = "".concat(date).concat(month.length > 1 ? month : '0' + month).concat(year);
              } else if (i.serial_number) {
                value = i.serial_number;
              } else if (i.start_number) {
                startNumber = i.start_number;
                value = null;
              } else if (i.year) {
                if (i.year === "Current Year (4 Char - ".concat(new Date().getFullYear(), ")")) {
                  value = new Date().getFullYear();
                } else if (i.year === "Current Year (2 Char - ".concat(new Date().getFullYear().toString().substr(2, 3), ")")) {
                  value = new Date().getFullYear().toString().substr(2, 3);
                } else {
                  value = i.academic_year;
                }
              }

              return {
                position: i.position,
                value: value
              };
            }).filter(function (i) {
              return i.position !== null;
            });
            var result = '';

            var _loop = function _loop(i) {
              var filteredConvertedFormats = convertedFormats.filter(function (item) {
                return item.position === uniqueSortedPositions[i];
              });

              if (filteredConvertedFormats.length > 1) {
                result += filteredConvertedFormats[filteredConvertedFormats.length - 1].value;
              } else {
                var index = convertedFormats.findIndex(function (item) {
                  return item.position === uniqueSortedPositions[i];
                });

                if (index !== -1) {
                  result += convertedFormats[index].value;
                }
              }
            };

            for (var i = 0; i < uniqueSortedPositions.length; i++) {
              _loop(i);
            }

            var username = this.candidateForm.get('generate_username').get('username').value;
            var usernameStartNumber = 0;

            if (username === this.FIRSTNAME_SECONDNAME) {
              var names = this.selectedCandidates.map(function (i) {
                return i.candidate_name;
              });
              var uniqueNames = names.filter(function (v, i, a) {
                return a.indexOf(v) === i;
              });
              usernameStartNumber = 0;
              names = names.map(function (name) {
                var splitedName = name.split(' ');
                return splitedName.length < 2 ? name : "".concat(splitedName[0], "_").concat(splitedName[1]);
              });
              var finalNames = [];
              uniqueNames.forEach(function (i) {
                var duplicatedNames = names.filter(function (j) {
                  return j === i;
                });

                if (duplicatedNames.length > 1) {
                  finalNames.push.apply(finalNames, _toConsumableArray(duplicatedNames.map(function (j) {
                    // check string leng
                    var splitedName = j.split(' ');
                    return splitedName.length < 2 ? "".concat(j, "_").concat(++usernameStartNumber) : "".concat(splitedName[0], "_").concat(splitedName[1], "_").concat(++usernameStartNumber);
                  })));
                  usernameStartNumber = 0;
                } else {
                  var splitedName = i.split(' ');
                  var finalName = splitedName.length < 2 ? i : "".concat(splitedName[0], "_").concat(splitedName[1]);
                  finalNames.push(finalName);
                }
              });

              for (var _i = 0; _i < this.selectedCandidates.length; _i++) {
                this.selectedCandidates[_i].generated_nis = result.replace(null, startNumber);
                startNumber++;
                this.selectedCandidates[_i].generated_username = finalNames[_i];
              }
            } else {
              for (var _i2 = 0; _i2 < this.selectedCandidates.length; _i2++) {
                this.selectedCandidates[_i2].generated_nis = result.replace(null, startNumber);
                startNumber++;

                if (username) {
                  this.selectedCandidates[_i2].generated_username = username;
                  username++;
                }
              }
            }
          }
        }, {
          key: "generateCustomFormat",
          value: function generateCustomFormat() {
            var username = this.candidateForm.get('generate_username').get('username').value;
            var usernameStartNumber = 0;
            var customFormat = this.candidateForm.get('custom_format').get('format').value;

            if (username === this.FIRSTNAME_SECONDNAME) {
              var names = this.selectedCandidates.map(function (i) {
                return i.candidate_name;
              });
              var uniqueNames = names.filter(function (v, i, a) {
                return a.indexOf(v) === i;
              });
              usernameStartNumber = 0;
              names = names.map(function (name) {
                var splitedName = name.split(' ');
                return splitedName.length < 2 ? name : "".concat(splitedName[0], "_").concat(splitedName[1]);
              });
              var finalNames = [];
              uniqueNames.forEach(function (i) {
                var duplicatedNames = names.filter(function (j) {
                  return j === i;
                });

                if (duplicatedNames.length > 1) {
                  finalNames.push.apply(finalNames, _toConsumableArray(duplicatedNames.map(function (j) {
                    // check string leng
                    var splitedName = j.split(' ');
                    return splitedName.length < 2 ? "".concat(j, "_").concat(++usernameStartNumber) : "".concat(splitedName[0], "_").concat(splitedName[1], "_").concat(++usernameStartNumber);
                  })));
                  usernameStartNumber = 0;
                } else {
                  var splitedName = i.split(' ');
                  var finalName = splitedName.length < 2 ? i : "".concat(splitedName[0], "_").concat(splitedName[1]);
                  finalNames.push(finalName);
                }
              });

              for (var i = 0; i < this.selectedCandidates.length; i++) {
                this.selectedCandidates[i].generated_nis = isNaN(+customFormat) ? customFormat + (i + 1) : customFormat++;
                this.selectedCandidates[i].generated_username = finalNames[i];
              }
            } else {
              // number format
              for (var _i3 = 0; _i3 < this.selectedCandidates.length; _i3++) {
                this.selectedCandidates[_i3].generated_nis = isNaN(+customFormat) ? customFormat + (_i3 + 1) : customFormat++;

                if (username) {
                  this.selectedCandidates[_i3].generated_username = username;
                  username++;
                }
              }
            }

            this.getNisPreview();
          }
        }, {
          key: "chunkArray",
          value: function chunkArray(items, size) {
            var chunks = [];

            for (var i = 0; i < items.length; i += size) {
              chunks.push(items.slice(i, i + size));
            }

            return chunks;
          }
        }, {
          key: "onGenerateNis",
          value: function onGenerateNis() {
            return (0, tslib__WEBPACK_IMPORTED_MODULE_13__.__awaiter)(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee2() {
              var _this18 = this;

              var checkedCandidates, hasMissingGeneratedData, candidates, chunks, t, mergedResult, hardError, _iterator, _step, chunk, observable, res, result, _mergedResult$success, _mergedResult$failed_, hasFailedResults, hasSuccessResults, failedHtml, _failedHtml;

              return _regeneratorRuntime().wrap(function _callee2$(_context2) {
                while (1) switch (_context2.prev = _context2.next) {
                  case 0:
                    if (this.subscription.submit) {
                      this.subscription.submit.unsubscribe();
                    }

                    checkedCandidates = this.selectedCandidates.filter(function (i) {
                      return i.checked === true;
                    });

                    if (!(checkedCandidates.length === 0)) {
                      _context2.next = 5;
                      break;
                    }

                    this.toastr.danger(this.translate.instant('other.menu_admission.candidate.generate_nis.no_candidate_selected'), _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                    return _context2.abrupt("return");

                  case 5:
                    hasMissingGeneratedData = checkedCandidates.some(function (i) {
                      return !i.generated_nis || !i.generated_username;
                    });

                    if (!hasMissingGeneratedData) {
                      _context2.next = 9;
                      break;
                    }

                    this.toastr.danger(this.translate.instant('other.menu_admission.candidate.generate_nis.missing_generated_data'), _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                    return _context2.abrupt("return");

                  case 9:
                    this.loading.submit = true;
                    candidates = this.selectedCandidates.filter(function (i) {
                      return i.checked === true;
                    }).map(function (item) {
                      return Object.assign(Object.assign({}, item), {
                        gender: item.gender ? item.gender === 'MALE' ? 'M' : 'F' : null,
                        generated_password: _this18.generatedPassword
                      });
                    });
                    chunks = this.chunkArray(candidates, this.GENERATE_NIS_CHUNK_SIZE);
                    this.generateNisProgress = {
                      current: 1,
                      total: chunks.length
                    };

                    if (chunks.length > 1) {
                      this.progressModalRef = this.modal.open(this.modalGenerateNisProgress, {
                        size: 'sm',
                        centered: true,
                        backdrop: 'static',
                        keyboard: false
                      });
                    }

                    this.ref.detectChanges();

                    t = function t(key, params) {
                      return _this18.translate.instant("other.menu_admission.candidate.generate_nis.".concat(key), params);
                    };

                    mergedResult = {
                      status: true,
                      message: null,
                      success_batches: 0,
                      failed_batches: 0,
                      success_results: [],
                      failed_results: []
                    };
                    hardError = false;
                    _iterator = _createForOfIteratorHelper(chunks);
                    _context2.prev = 19;

                    _iterator.s();

                  case 21:
                    if ((_step = _iterator.n()).done) {
                      _context2.next = 43;
                      break;
                    }

                    chunk = _step.value;
                    _context2.prev = 23;
                    _context2.next = 26;
                    return this.admissionService.candidateGenerateNisMonolith({
                      join_date: this.candidateForm.value.join_date,
                      candidates: chunk
                    });

                  case 26:
                    observable = _context2.sent;
                    _context2.next = 29;
                    return observable.toPromise();

                  case 29:
                    res = _context2.sent;

                    if (res.error === 0) {
                      result = res.result;
                      mergedResult.status = mergedResult.status && result.status === true;
                      mergedResult.success_batches += result.success_batches || 0;
                      mergedResult.failed_batches += result.failed_batches || 0;

                      if (result.success_results) {
                        (_mergedResult$success = mergedResult.success_results).push.apply(_mergedResult$success, _toConsumableArray(result.success_results));
                      }

                      if (result.failed_results) {
                        (_mergedResult$failed_ = mergedResult.failed_results).push.apply(_mergedResult$failed_, _toConsumableArray(result.failed_results));
                      }

                      if (result.status !== true && !mergedResult.message) {
                        mergedResult.message = result.message;
                      }
                    } else {
                      hardError = true;

                      if (!mergedResult.message) {
                        mergedResult.message = res.message;
                      }

                      mergedResult.status = false;
                      mergedResult.failed_batches += chunk.length;
                    }

                    _context2.next = 39;
                    break;

                  case 33:
                    _context2.prev = 33;
                    _context2.t0 = _context2["catch"](23);
                    hardError = true;

                    if (!mergedResult.message) {
                      mergedResult.message = _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error;
                    }

                    mergedResult.status = false;
                    mergedResult.failed_batches += chunk.length;

                  case 39:
                    this.generateNisProgress = Object.assign(Object.assign({}, this.generateNisProgress), {
                      current: this.generateNisProgress.current + 1
                    });
                    this.ref.detectChanges();

                  case 41:
                    _context2.next = 21;
                    break;

                  case 43:
                    _context2.next = 48;
                    break;

                  case 45:
                    _context2.prev = 45;
                    _context2.t1 = _context2["catch"](19);

                    _iterator.e(_context2.t1);

                  case 48:
                    _context2.prev = 48;

                    _iterator.f();

                    return _context2.finish(48);

                  case 51:
                    this.loading.submit = false;
                    this.generateNisProgress = {
                      current: 0,
                      total: 0
                    };

                    if (this.progressModalRef) {
                      this.progressModalRef.close();
                      this.progressModalRef = null;
                    }

                    hasFailedResults = mergedResult.failed_results.length > 0 || hardError;
                    hasSuccessResults = mergedResult.success_results.length > 0;

                    if (mergedResult.status === true && !hasFailedResults) {
                      sweetalert2__WEBPACK_IMPORTED_MODULE_1___default().fire({
                        title: t('success'),
                        html: "<div>".concat(t('successfully_generated_nis'), "</div>"),
                        icon: 'success',
                        confirmButtonColor: '#3085d6',
                        allowOutsideClick: false,
                        allowEscapeKey: false
                      });
                      this.closeModal();
                    } else if (hasSuccessResults && hasFailedResults) {
                      failedHtml = this.buildFailedResultsHtml(mergedResult.failed_results, t);
                      sweetalert2__WEBPACK_IMPORTED_MODULE_1___default().fire({
                        title: t('partial_success'),
                        html: "<div style=\"text-align:left;\">" + "<p style=\"color:#00d68f;font-weight:bold;\">".concat(t('success_generated_nis_for', {
                          count: mergedResult.success_batches
                        }), "</p>") + "<p style=\"color:#ff3d71;font-weight:bold;\">".concat(t('however_failed', {
                          count: mergedResult.failed_batches
                        }), "</p>") + failedHtml + "</div>",
                        icon: 'warning',
                        confirmButtonColor: '#3085d6',
                        allowOutsideClick: false,
                        allowEscapeKey: false,
                        width: '600px'
                      });
                      this.closeModal();
                    } else {
                      _failedHtml = mergedResult.failed_results.length > 0 ? this.buildFailedResultsHtml(mergedResult.failed_results, t) : "<p>".concat(mergedResult.message, "</p>");
                      sweetalert2__WEBPACK_IMPORTED_MODULE_1___default().fire({
                        title: t('error'),
                        html: "<div style=\"text-align:left;\">" + (mergedResult.message ? "<p style=\"font-weight:bold;\">".concat(mergedResult.message, "</p>") : '') + _failedHtml + "</div>",
                        icon: 'error',
                        confirmButtonColor: '#3085d6',
                        allowOutsideClick: false,
                        allowEscapeKey: false,
                        width: '600px'
                      });
                    }

                    this.ref.detectChanges();

                  case 58:
                  case "end":
                    return _context2.stop();
                }
              }, _callee2, this, [[19, 45, 48, 51], [23, 33]]);
            }));
          }
        }, {
          key: "buildFailedResultsHtml",
          value: function buildFailedResultsHtml(failedResults, t) {
            var html = '';

            var _iterator2 = _createForOfIteratorHelper(failedResults),
                _step2;

            try {
              for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
                var batch = _step2.value;
                html += "<div style=\"margin-bottom:12px;border:1px solid #edf1f7;border-radius:4px;padding:10px;\">";
                html += "<p style=\"margin:0 0 6px 0;font-weight:bold;\">".concat(t('job_sequence'), " ").concat(batch.batch, " <span style=\"color:#8f9bb3;font-weight:normal;\">\u2014 ").concat(batch.message, "</span></p>");

                if (batch.failed_candidates && batch.failed_candidates.length > 0) {
                  html += "<table style=\"width:100%;border-collapse:collapse;font-size:0.85rem;\">";
                  html += "<thead><tr style=\"background:#f7f9fc;\"><th style=\"text-align:left;padding:4px 8px;border-bottom:1px solid #edf1f7;\">".concat(t('candidate_name_column'), "</th><th style=\"text-align:left;padding:4px 8px;border-bottom:1px solid #edf1f7;\">").concat(t('form_number_column'), "</th></tr></thead>");
                  html += "<tbody>";

                  var _iterator3 = _createForOfIteratorHelper(batch.failed_candidates),
                      _step3;

                  try {
                    for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
                      var candidate = _step3.value;
                      html += "<tr><td style=\"padding:4px 8px;border-bottom:1px solid #edf1f7;\">".concat(candidate.candidate_name || '-', "</td><td style=\"padding:4px 8px;border-bottom:1px solid #edf1f7;\">").concat(candidate.form_number || '-', "</td></tr>");
                    }
                  } catch (err) {
                    _iterator3.e(err);
                  } finally {
                    _iterator3.f();
                  }

                  html += "</tbody></table>";
                }

                html += "</div>";
              }
            } catch (err) {
              _iterator2.e(err);
            } finally {
              _iterator2.f();
            }

            return html;
          }
        }, {
          key: "setSettingFormatValidators",
          value: function setSettingFormatValidators() {
            var fields = [['year', 'position'], ['year', 'year'], ['join_date', 'position'], ['join_date', 'join_date'], ['serial_number', 'position'], ['serial_number', 'serial_number'], ['start_number', 'position'], ['start_number', 'start_number']];
            var sf = this.candidateForm.get('setting_format');
            fields.forEach(function (_ref9) {
              var _ref10 = _slicedToArray(_ref9, 2),
                  group = _ref10[0],
                  field = _ref10[1];

              var control = sf.get(group).get(field);
              control.setValidators(_angular_forms__WEBPACK_IMPORTED_MODULE_11__.Validators.required);
              control.updateValueAndValidity();
            });
          }
        }, {
          key: "clearSettingFormatValidators",
          value: function clearSettingFormatValidators() {
            var sf = this.candidateForm.get('setting_format');
            ['year', 'join_date', 'serial_number', 'start_number'].forEach(function (group) {
              var g = sf.get(group);
              Object.keys(g.controls).forEach(function (key) {
                g.get(key).clearValidators();
                g.get(key).updateValueAndValidity();
              });
            });
          }
        }, {
          key: "setCustomFormatValidators",
          value: function setCustomFormatValidators() {// this.candidateForm.get('custom_format').get('format').setValidators(Validators.required);
          }
        }, {
          key: "clearCustomFormatValidators",
          value: function clearCustomFormatValidators() {
            // this.getMaximumNis();
            // this.candidateForm.get('custom_format').get('format').setValue(null);
            this.candidateForm.get('custom_format').get('format').clearValidators();
            this.candidateForm.get('custom_format').get('format').updateValueAndValidity();
          }
        }, {
          key: "getMaximumNis",
          value: function getMaximumNis() {
            var _this19 = this;

            if (this.subscription.nis) {
              this.subscription.nis.unsubscribe();
            }

            this.loading.nis = true;
            this.subscription.nis = this.studentService.getMaximumDataMonolith({
              all: false,
              data: 'nis',
              school_location_ids: [this.schoolLocationId].filter(Boolean)
            }).subscribe(function (res) {
              if (!res.error) {
                _this19.candidateForm.get('custom_format').get('format').setValue(res.result[_this19.schoolLocationName || 'NIS']);
              } else {
                _this19.toastr.danger(res.message, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this19.loading.nis = false;

              _this19.ref.detectChanges();
            }, function (err) {
              _this19.toastr.danger(_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this19.loading.nis = false;

              _this19.ref.detectChanges();
            });
          }
        }, {
          key: "getMaximumUsername",
          value: function getMaximumUsername() {
            var _this20 = this;

            if (this.subscription.username) {
              this.subscription.username.unsubscribe();
            }

            var generateUsernameBySchool = this.candidateForm.get('generate_username').get('by_school').value;
            this.loading.username = true;
            this.subscription.username = this.studentService.getMaximumDataMonolith({
              all: true,
              data: 'username',
              school_location_ids: generateUsernameBySchool ? [this.schoolLocationId].filter(Boolean) : []
            }).subscribe(function (res) {
              if (!res.error) {
                _this20.candidateForm.get('generate_username').get('username').setValue(res.result['Username'] || null); // this.candidateForm.get('generate_username').get('username_label').setValue(res.result['Username'] || null);
                // this.candidateForm.get('custom_format').get('format').setValue(res.data.Username || null);

              } else {
                _this20.toastr.danger(res.message, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this20.loading.username = false;

              _this20.ref.detectChanges();
            }, function (err) {
              _this20.toastr.danger(_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this20.loading.username = false;

              _this20.ref.detectChanges();
            });
          }
        }, {
          key: "getNisPreview",
          value: function getNisPreview() {
            var _this21 = this;

            this.loading.generateNisPreview = true;

            if (this.subscription.generateNisPreview) {
              this.subscription.generateNisPreview.unsubscribe();
            }

            this.subscription.generateNisPreview = this.admissionService.getGeneratedNisPreview({
              candidates: this.selectedCandidates.map(function (i) {
                return {
                  candidate_id: i.candidate_id,
                  candidate_name: i.candidate_name,
                  generated_nis: _this21.candidateForm.get('custom_format').get('format').value
                };
              })
            }).subscribe(function (res) {
              if (res.status) {
                // check kalau semua nis generatedny sama kayak ad di form, skipp
                if (res.data.some(function (i) {
                  return i.generated_nis !== _this21.candidateForm.get('custom_format').get('format').value;
                })) {
                  _this21.selectedCandidates = _this21.selectedCandidates.map(function (i) {
                    var preview = res.data.find(function (j) {
                      return j.candidate_id === i.candidate_id;
                    });
                    return Object.assign(Object.assign({}, i), {
                      generated_nis: preview ? preview.generated_nis : null
                    });
                  });
                }
              } else {
                _this21.toastr.danger(res.message, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this21.loading.generateNisPreview = false;

              _this21.ref.detectChanges();
            }, function (err) {
              _this21.toastr.danger(_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this21.loading.generateNisPreview = false;

              _this21.ref.detectChanges();
            });
          }
        }]);
      }();

      _AdmissionCandidateGenerateNisComponent.ɵfac = function AdmissionCandidateGenerateNisComponent_Factory(t) {
        return new (t || _AdmissionCandidateGenerateNisComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_api_admission_service__WEBPACK_IMPORTED_MODULE_2__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_api_auth_service__WEBPACK_IMPORTED_MODULE_3__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_api_tenant_service__WEBPACK_IMPORTED_MODULE_4__.TenantService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_api_student_data_service__WEBPACK_IMPORTED_MODULE_5__.StudentDataService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_15__.NgbModal), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_10__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__.TranslateService));
      };

      _AdmissionCandidateGenerateNisComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineComponent"]({
        type: _AdmissionCandidateGenerateNisComponent,
        selectors: [["skr-admission-candidate-generate-nis"]],
        viewQuery: function AdmissionCandidateGenerateNisComponent_Query(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵviewQuery"](_c0, 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵviewQuery"](_c1, 5);
          }

          if (rf & 2) {
            var _t;

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵloadQuery"]()) && (ctx.modalGenerateNis = _t.first);
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵloadQuery"]()) && (ctx.modalGenerateNisProgress = _t.first);
          }
        },
        inputs: {
          open: "open",
          currentStatus: "currentStatus"
        },
        outputs: {
          close: "close"
        },
        features: [_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵNgOnChangesFeature"]],
        decls: 4,
        vars: 0,
        consts: [["modalGenerateNis", ""], ["modalGenerateNisProgress", ""], [1, "modal-content", 3, "formGroup"], [1, "modal-header", 3, "nbSpinner"], [1, "modal-title"], ["aria-label", "Close", "type", "button", 1, "close", 3, "click"], ["aria-hidden", "true"], [1, "modal-body", 3, "nbSpinner"], [1, "row", "form-group"], [1, "col-md-3"], [3, "academicYearChanged"], [3, "isDisabled", "academicYear", "usingLocalStorage", "schoolLevelAndLocationChanged"], [3, "academicYear", "isDisabled", "schoolLevelId", "placeholder", "isUsedForRead", "schoolLocationId", "usingLocalStorage", "batchChanged"], [1, "col-md-3", "col-12"], [1, "align-self-lg-end"], ["type", "text", "fullWidth", "", "nbInput", "", 3, "formControl", "placeholder"], ["nbSuffix", "", "nbButton", "", "ghost", ""], ["pack", "eva", 3, "icon"], [1, "row"], [1, "col-md-12"], [1, "form-group"], [1, "font-weight-bold"], [4, "ngIf"], ["class", "table-responsive mt-3 table-wrapper-scroll-y", 4, "ngIf"], [1, "row", "mt-3"], [1, "form-group", "border", "border-bottom", "p-md-3"], [1, "label"], ["formControlName", "generate_format"], [3, "value", "valueChange"], [1, "border"], [1, "bg-secondary", "p-md-3"], ["formGroupName", "generate_username", 1, "form-group", "border", "p-md-3", 3, "nbSpinner"], [1, "form-check"], ["formControlName", "by_school", 3, "checkedChange"], [1, "form-row"], [1, "col-md-4"], [1, "label", "font-weight-bold"], [1, "col-md-8"], ["formControlName", "username", "fullWidth", "", "nbInput", "", "type", "number", 3, "placeholder"], [1, "form-group", "border", "p-md-3"], ["formControlName", "generate_password_label", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["nbButton", "", "status", "success", 1, "float-right", 3, "disabled", "click"], ["class", "row mt-3", 4, "ngIf"], [1, "modal-footer"], [1, "row", "float-right"], ["nbButton", "", "status", "success", 3, "nbSpinner", "disabled", "click"], ["status", "warning", 3, "textContent"], [1, "table-responsive", "mt-3", "table-wrapper-scroll-y"], [1, "table", "table-bordered"], [1, "thead-dark", "text-center"], [3, "checked", "disabled", "checkedChange"], [1, "text-center"], ["colspan", "6"], [1, "mt-3", 3, "show"], [4, "ngFor", "ngForOf"], [3, "checked", "checkedChange"], ["colspan", "6", 1, "text-center"], ["formGroupName", "custom_format", 1, "form-row", "p-md-3"], ["formControlName", "format", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formGroupName", "setting_format"], ["formGroupName", "year", 1, "form-row"], [1, "col-md-4", "p-md-3"], ["formControlName", "position", "fullWidth", "", "nbInput", "", "type", "number", 3, "placeholder"], ["formControlName", "year", 3, "items", "placeholder"], ["academicYearOnly", "true", 3, "localStorageName", "academicYearChanged", 4, "ngIf"], ["formGroupName", "join_date", 1, "form-row"], ["formControlName", "join_date", "fullWidth", "", "nbInput", "", "type", "text", 3, "nbDatepicker", "placeholder", "keydown"], ["format", "yyyy-MM-dd"], ["settingJoinDatePicker", ""], ["formGroupName", "serial_number", 1, "form-row"], ["formControlName", "serial_number", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["formGroupName", "start_number", 1, "form-row"], [1, "text-danger"], ["formControlName", "start_number", "fullWidth", "", "nbInput", "", "type", "text", 3, "placeholder"], ["academicYearOnly", "true", 3, "localStorageName", "academicYearChanged"], [1, "table-responsive", "table-wrapper-scroll-y"], [3, "nbSpinner"], [1, "col-md-6"], ["joinDatePicker", ""], [1, "modal-content"], [1, "modal-body", "p-4"], [1, "mb-2", "text-center"], ["status", "primary", 3, "value", "displayValue"]],
        template: function AdmissionCandidateGenerateNisComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](0, AdmissionCandidateGenerateNisComponent_ng_template_0_Template, 96, 79, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplateRefExtractor"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](2, AdmissionCandidateGenerateNisComponent_ng_template_2_Template, 6, 9, "ng-template", null, 1, _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplateRefExtractor"]);
          }
        },
        directives: [_angular_forms__WEBPACK_IMPORTED_MODULE_11__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormGroupDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbSpinnerDirective, _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_6__.AcademicYearComponent, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_7__.SchoolLevelAndLocationFilteredComponent, _select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_8__.SelectBatchComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbFormFieldComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControlDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbSuffixDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbIconComponent, _angular_common__WEBPACK_IMPORTED_MODULE_17__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbRadioGroupComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormControlName, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbRadioComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormGroupName, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbCheckboxComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NumberValueAccessor, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbAlertComponent, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_9__.StatusLoadingComponent, _angular_common__WEBPACK_IMPORTED_MODULE_17__.NgForOf, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_18__.NgSelectComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbDatepickerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbDatepickerComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbProgressBarComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__.TranslatePipe, _angular_common__WEBPACK_IMPORTED_MODULE_17__.DatePipe],
        styles: ["ngx-datatable[_ngcontent-%COMP%] {\n  min-height: 10rem;\n  height: calc(100vh - 4 * 4.5rem);\n}\n\n.ngx-datatable.scroll-vertical[_ngcontent-%COMP%]   .datatable-body[_ngcontent-%COMP%] {\n  overflow-x: hidden;\n}\n\n.ngx-datatable.fixed-header[_ngcontent-%COMP%]   .datatable-header[_ngcontent-%COMP%]   .datatable-header-inner[_ngcontent-%COMP%]   .datatable-header-cell[_ngcontent-%COMP%] {\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  white-space: normal !important;\n  text-align: center !important;\n  vertical-align: middle !important;\n}\n\n.card-detail-completed[_ngcontent-%COMP%] {\n  width: 50rem;\n  height: auto;\n}\n\n.card-detail-generateNIS-completed[_ngcontent-%COMP%] {\n  width: 60rem;\n  height: auto;\n}\n\n.table-wrapper-scroll-y[_ngcontent-%COMP%] {\n  display: block;\n  max-height: 200px;\n  overflow-y: auto;\n  -ms-overflow-style: -ms-autohiding-scrollbar;\n}\n\n  .ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    65604:
    /*!**************************************************************************************************************!*\
      !*** ./src/app/@core/components/admission-candidate-generate-nis/admission-candidate-generate-nis.module.ts ***!
      \**************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AdmissionCandidateGenerateNisModule": function AdmissionCandidateGenerateNisModule() {
          return (
            /* binding */
            _AdmissionCandidateGenerateNisModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _api_admission_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../api/admission.service */
      78891);
      /* harmony import */


      var _admission_candidate_generate_nis_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ./admission-candidate-generate-nis.component */
      21212);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _theme_components_select_options_academic_year_academic_year_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../@theme/components/select-options/academic-year/academic-year.module */
      34297);
      /* harmony import */


      var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! @ng-select/ng-select */
      21499);
      /* harmony import */


      var _api_tenant_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../api/tenant.service */
      45737);
      /* harmony import */


      var _theme_theme_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../@theme/theme.module */
      1230);
      /* harmony import */


      var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module */
      74338);
      /* harmony import */


      var _select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../select-batch/select-batch.module */
      28490);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var _AdmissionCandidateGenerateNisModule = /*#__PURE__*/_createClass(function _AdmissionCandidateGenerateNisModule() {
        _classCallCheck(this, _AdmissionCandidateGenerateNisModule);
      });

      _AdmissionCandidateGenerateNisModule.ɵfac = function AdmissionCandidateGenerateNisModule_Factory(t) {
        return new (t || _AdmissionCandidateGenerateNisModule)();
      };

      _AdmissionCandidateGenerateNisModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineNgModule"]({
        type: _AdmissionCandidateGenerateNisModule
      });
      _AdmissionCandidateGenerateNisModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineInjector"]({
        providers: [_api_admission_service__WEBPACK_IMPORTED_MODULE_0__.AdmissionService, _api_tenant_service__WEBPACK_IMPORTED_MODULE_3__.TenantService],
        imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_8__.CommonModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_9__.TranslateModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbCheckboxModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbButtonModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbSpinnerModule, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.ReactiveFormsModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbRadioModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbDatepickerModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbInputModule, _theme_components_select_options_academic_year_academic_year_module__WEBPACK_IMPORTED_MODULE_2__.AcademicYearModule, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_12__.NgSelectModule, _theme_theme_module__WEBPACK_IMPORTED_MODULE_4__.ThemeModule, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_module__WEBPACK_IMPORTED_MODULE_5__.SchoolLevelAndLocationFilteredModule, _select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_6__.SelectBatchModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbIconModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbFormFieldModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbProgressBarModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbAlertModule]]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵsetNgModuleScope"](_AdmissionCandidateGenerateNisModule, {
          declarations: [_admission_candidate_generate_nis_component__WEBPACK_IMPORTED_MODULE_1__.AdmissionCandidateGenerateNisComponent],
          imports: [_angular_common__WEBPACK_IMPORTED_MODULE_8__.CommonModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_9__.TranslateModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbCheckboxModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbButtonModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbSpinnerModule, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.ReactiveFormsModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbRadioModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbDatepickerModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbInputModule, _theme_components_select_options_academic_year_academic_year_module__WEBPACK_IMPORTED_MODULE_2__.AcademicYearModule, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_12__.NgSelectModule, _theme_theme_module__WEBPACK_IMPORTED_MODULE_4__.ThemeModule, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_module__WEBPACK_IMPORTED_MODULE_5__.SchoolLevelAndLocationFilteredModule, _select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_6__.SelectBatchModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbIconModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbFormFieldModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbProgressBarModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_10__.NbAlertModule],
          exports: [_admission_candidate_generate_nis_component__WEBPACK_IMPORTED_MODULE_1__.AdmissionCandidateGenerateNisComponent]
        });
      })();
      /***/

    }
  }]);
})();