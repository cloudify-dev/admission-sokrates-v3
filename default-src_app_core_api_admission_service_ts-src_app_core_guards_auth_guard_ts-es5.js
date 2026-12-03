(function () {
  function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == typeof h && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(typeof e + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }

  function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }

  function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }

  function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }

  function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }

  function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }

  (self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["default-src_app_core_api_admission_service_ts-src_app_core_guards_auth_guard_ts"], {
    /***/
    78891:
    /*!************************************************!*\
      !*** ./src/app/@core/api/admission.service.ts ***!
      \************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AdmissionService": function AdmissionService() {
          return (
            /* binding */
            _AdmissionService
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! tslib */
      65353);
      /* harmony import */


      var _utils_config_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../utils/config.service */
      95698);
      /* harmony import */


      var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! rxjs */
      267);
      /* harmony import */


      var rxjs__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! rxjs */
      7535);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! rxjs/operators */
      14089);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! rxjs/operators */
      27813);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! rxjs/operators */
      12277);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! rxjs/operators */
      72072);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_common_http__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! @angular/common/http */
      31887);
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _auth_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ./auth.service */
      20586);
      /* harmony import */


      var _api_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./api.service */
      66948);
      /* harmony import */


      var _utils_local_storage_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../utils/local-storage.service */
      74216);
      /* harmony import */


      var _master_data_cache_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ./master-data-cache.service */
      92668);

      var _AdmissionService = /*#__PURE__*/function () {
        function _AdmissionService(http, router, configService, authService, apiService, localStorageService, masterDataCacheService) {
          _classCallCheck(this, _AdmissionService);

          this.http = http;
          this.router = router;
          this.configService = configService;
          this.authService = authService;
          this.apiService = apiService;
          this.localStorageService = localStorageService;
          this.masterDataCacheService = masterDataCacheService;
          this.service = 'admission-http';
          this.urlTenantHostnameV1 = '/v1';
          this.batchCopySourcesCache = null;
          this.batchCopySourcesRequest$ = null;
        }
        /**
         * BATCH [START]
         * @param params
         * @param real
         */


        return _createClass(_AdmissionService, [{
          key: "batchList",
          value: function batchList(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, '/v1/batches', params, true, real);
          }
        }, {
          key: "batchCreate",
          value: function batchCreate(data) {
            return this.apiService.put(this.service, '/v1/batches', data);
          }
        }, {
          key: "batchBulkCreate",
          value: function batchBulkCreate(data) {
            return this.apiService.put(this.service, '/v1/batches/bulk', data);
          }
        }, {
          key: "batchCopySources",
          value: function batchCopySources() {
            var _this = this;

            var data = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
            var useCache = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;

            if (useCache && this.batchCopySourcesCache) {
              return (0, rxjs__WEBPACK_IMPORTED_MODULE_5__.of)(this.batchCopySourcesCache);
            }

            if (useCache && this.batchCopySourcesRequest$) {
              return this.batchCopySourcesRequest$;
            }

            var request$ = this.apiService.post(this.service, '/v1/batches/copy-sources', data).pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.tap)(function (response) {
              if (useCache && response && response.status) {
                _this.batchCopySourcesCache = response;
              }
            }), (0, rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.finalize)(function () {
              if (useCache) {
                _this.batchCopySourcesRequest$ = null;
              }
            }), (0, rxjs_operators__WEBPACK_IMPORTED_MODULE_8__.shareReplay)(1));

            if (useCache) {
              this.batchCopySourcesRequest$ = request$;
            }

            return request$;
          }
        }, {
          key: "clearBatchCopySourcesCache",
          value: function clearBatchCopySourcesCache() {
            this.batchCopySourcesCache = null;
            this.batchCopySourcesRequest$ = null;
          }
        }, {
          key: "batchDetail",
          value: function batchDetail(batchId) {
            return this.apiService.get(this.service, "/v1/batches/".concat(batchId));
          }
        }, {
          key: "batchUpdate",
          value: function batchUpdate(batchId, data) {
            return this.apiService.patch(this.service, "/v1/batches/".concat(batchId), data);
          }
        }, {
          key: "batchFiltered",
          value: function batchFiltered(params) {
            return this.apiService.post(this.service, '/v1/batches/filtered', params);
          }
        }, {
          key: "batchAuthlessFiltered",
          value: function batchAuthlessFiltered(params) {
            var url = this.configService.getApiUrl(this.service, '/authless/v1/batches/filtered');
            return this.http.post(url, params);
          }
        }, {
          key: "batchDelete",
          value: function batchDelete(batchId) {
            return this.apiService["delete"](this.service, "/v1/batches/".concat(batchId));
          }
        }, {
          key: "batchSteps",
          value: function batchSteps(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, '/v1/batches/step', params, true, real);
          }
        }, {
          key: "batchInternal",
          value: function batchInternal(params) {
            return this.apiService.get(this.service, '/v1/batches/internal', params);
          }
        }, {
          key: "batchesFeeRelations",
          value: function batchesFeeRelations(params) {
            return this.apiService.post(this.service, '/v1/fee-relations/by-batch', params);
          }
        }, {
          key: "studentInternal",
          value: function studentInternal(params) {
            return this.apiService.get(this.service, '/v1/students/internal', params);
          }
        }, {
          key: "getAvailableBatchInternalParent",
          value: function getAvailableBatchInternalParent(body) {
            return this.apiService.post(this.service, '/v1/batches/student-internal/parent/available-batch', body);
          }
          /**
           * BATCH [END]
           * @param params
           * @param real
           */

          /**
           * CANDIDATE [START]
           */

        }, {
          key: "candidateCheckSiblings",
          value: function candidateCheckSiblings(candidateId) {
            return this.apiService.get(this.service, "/v1/candidates/".concat(candidateId, "/check-siblings"));
          }
        }, {
          key: "candidateList",
          value: function candidateList(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, '/v1/candidates', params, true, real);
          }
        }, {
          key: "candidateListV2",
          value: function candidateListV2(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, '/v1/candidates-v2', params, true, real);
          }
        }, {
          key: "candidateDetail",
          value: function candidateDetail(candidateId) {
            return this.apiService.get(this.service, "/v1/candidates/".concat(candidateId));
          }
        }, {
          key: "candidateDiscountDetails",
          value: function candidateDiscountDetails(candidateId) {
            return this.apiService.get(this.service, "/v1/candidates/".concat(candidateId, "/discounts"));
          }
        }, {
          key: "candidateDiscountCreate",
          value: function candidateDiscountCreate(body) {
            return this.apiService.put(this.service, "/v1/candidates/discounts", body);
          }
        }, {
          key: "candidateFeeDiscountCreate",
          value: function candidateFeeDiscountCreate(body) {
            return this.apiService.put(this.service, "/v1/candidates/fee-discounts", body);
          }
        }, {
          key: "candidateFeeDiscountCreateV2",
          value: function candidateFeeDiscountCreateV2(body) {
            return this.apiService.put(this.service, "/v1/candidates/fee-discounts-v2", body);
          }
        }, {
          key: "candidateFeeDiscountApproval",
          value: function candidateFeeDiscountApproval(body) {
            return this.apiService.post(this.service, "/v1/candidates/fee-discounts-approval", body);
          }
        }, {
          key: "candidateFeeDiscountApprovalV2",
          value: function candidateFeeDiscountApprovalV2(body) {
            return this.apiService.post(this.service, "/v1/candidates/fee-discounts-approval-v2", body);
          }
        }, {
          key: "candidateMe",
          value: function candidateMe() {
            return this.apiService.get(this.service, '/v1/candidates/me');
          }
        }, {
          key: "parentCandidateMe",
          value: function parentCandidateMe() {
            return this.apiService.get(this.service, '/v1/candidates/parent/me');
          }
        }, {
          key: "getCandidateChildren",
          value: function getCandidateChildren(data) {
            return this.apiService.post(this.service, '/v1/candidates/check-children', data);
          }
        }, {
          key: "candidateInternalCreate",
          value: function candidateInternalCreate(data) {
            return this.apiService.put(this.service, '/v1/candidates/registration/internal', data);
          }
        }, {
          key: "candidateInternalCreateMonolith",
          value: function candidateInternalCreateMonolith(data) {
            return (0, tslib__WEBPACK_IMPORTED_MODULE_9__.__awaiter)(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
              var url;
              return _regeneratorRuntime().wrap(function _callee$(_context) {
                while (1) switch (_context.prev = _context.next) {
                  case 0:
                    url = this.configService.getClientUrl().concat("/customer/admission/registration/internal");
                    return _context.abrupt("return", this.postMonolith(url, data));

                  case 2:
                  case "end":
                    return _context.stop();
                }
              }, _callee, this);
            }));
          }
        }, {
          key: "candidateExternalCreate",
          value: function candidateExternalCreate(data) {
            return this.apiService.put(this.service, '/v1/candidates/registration/external', data);
          }
        }, {
          key: "candidateExternalCreateMonolith",
          value: function candidateExternalCreateMonolith(data) {
            return (0, tslib__WEBPACK_IMPORTED_MODULE_9__.__awaiter)(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee2() {
              var url;
              return _regeneratorRuntime().wrap(function _callee2$(_context2) {
                while (1) switch (_context2.prev = _context2.next) {
                  case 0:
                    url = this.configService.getClientUrl().concat("/customer/admission/registration/external");
                    return _context2.abrupt("return", this.postMonolith(url, data));

                  case 2:
                  case "end":
                    return _context2.stop();
                }
              }, _callee2, this);
            }));
          }
        }, {
          key: "candidateExternalParentCreate",
          value: function candidateExternalParentCreate(data) {
            return this.apiService.put(this.service, '/v1/candidates/registration/external/parent', data);
          }
        }, {
          key: "candidateExternalParentCreateMonolith",
          value: function candidateExternalParentCreateMonolith(data) {
            return (0, tslib__WEBPACK_IMPORTED_MODULE_9__.__awaiter)(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee3() {
              var url;
              return _regeneratorRuntime().wrap(function _callee3$(_context3) {
                while (1) switch (_context3.prev = _context3.next) {
                  case 0:
                    url = this.configService.getClientUrl().concat("/customer/admission/registration/external/parent");
                    return _context3.abrupt("return", this.postMonolith(url, data));

                  case 2:
                  case "end":
                    return _context3.stop();
                }
              }, _callee3, this);
            }));
          }
          /** Upload external candidates: same endpoint the Luckysheet upload (candidate-new.html) posts to. */

        }, {
          key: "candidateExternalUploadMonolith",
          value: function candidateExternalUploadMonolith(data) {
            return (0, tslib__WEBPACK_IMPORTED_MODULE_9__.__awaiter)(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee4() {
              var url;
              return _regeneratorRuntime().wrap(function _callee4$(_context4) {
                while (1) switch (_context4.prev = _context4.next) {
                  case 0:
                    url = this.configService.getClientUrl().concat("/customer/admission/registration/external/upload");
                    return _context4.abrupt("return", this.postMonolith(url, data));

                  case 2:
                  case "end":
                    return _context4.stop();
                }
              }, _callee4, this);
            }));
          }
        }, {
          key: "candidateExternalRegisterPpdbCreate",
          value: function candidateExternalRegisterPpdbCreate(data) {
            return this.apiService.put(this.service, '/v1/candidates/registration/external/register-ppdb', data);
          }
        }, {
          key: "candidateExternalRegisterCandidateRole",
          value: function candidateExternalRegisterCandidateRole(data) {
            return this.apiService.put(this.service, '/v1/candidates/registration/external/register-candidate-role', data);
          }
        }, {
          key: "checkParticipant",
          value: function checkParticipant(batchId) {
            return this.apiService.get(this.service, "/v1/candidates/check-participant/".concat(batchId));
          }
        }, {
          key: "candidateUpdate",
          value: function candidateUpdate(candidateId, data) {
            return this.apiService.patch(this.service, "/v1/candidates/".concat(candidateId), data);
          }
        }, {
          key: "candidateParentUpdate",
          value: function candidateParentUpdate(candidateId, data) {
            return this.apiService.patch(this.service, "/v1/candidates/".concat(candidateId, "/parents"), data);
          }
        }, {
          key: "candidateSiblingUpdate",
          value: function candidateSiblingUpdate(candidateId, data) {
            return this.apiService.patch(this.service, "/v1/candidates/".concat(candidateId, "/siblings"), data);
          }
        }, {
          key: "candidateAchievementUpdate",
          value: function candidateAchievementUpdate(candidateId, data) {
            return this.apiService.patch(this.service, "/v1/candidates/".concat(candidateId, "/achievements"), data);
          }
        }, {
          key: "candidateExportExcel",
          value: function candidateExportExcel(params) {
            return this.apiService.get(this.service, '/export/v1/candidates/excel', params, true, false, {
              responseType: 'blob'
            });
          }
        }, {
          key: "candidateReRegisterExportExcel",
          value: function candidateReRegisterExportExcel(params) {
            return this.apiService.get(this.service, '/export/v1/re-register/candidates/excel', params, true, false, {
              responseType: 'blob'
            });
          }
        }, {
          key: "candidateTestSchedules",
          value: function candidateTestSchedules(candidateId) {
            return this.apiService.get(this.service, "/v1/candidates/".concat(candidateId, "/schedules"));
          }
        }, {
          key: "checkTestResult",
          value: function checkTestResult(candidateId) {
            return this.apiService.get(this.service, "/v1/candidates/".concat(candidateId, "/results"));
          }
        }, {
          key: "reRegisterCandidate",
          value: function reRegisterCandidate(candidateId, data) {
            return this.apiService.put(this.service, "/v1/candidates/".concat(candidateId, "/re-register"), data);
          }
        }, {
          key: "createPaymentGateway",
          value: function createPaymentGateway(candidateId, data) {
            return this.apiService.post(this.service, "/v1/candidates/".concat(candidateId, "/paymentGateway/createPayment"), data);
          }
        }, {
          key: "registrationPaymentStatus",
          value: function registrationPaymentStatus(candidateId, data) {
            return this.apiService.post(this.service, "/v1/candidates/".concat(candidateId, "/paymentGateway/paymentStatus"), data);
          }
        }, {
          key: "candidateRegistrationPayment",
          value: function candidateRegistrationPayment(candidateId) {
            return this.apiService.get(this.service, "/v1/candidates/".concat(candidateId, "/payments/registration"));
          }
        }, {
          key: "submitRegistrationPayment",
          value: function submitRegistrationPayment(candidateId, data) {
            return this.apiService.put(this.service, "/v1/candidates/".concat(candidateId, "/payments/registration"), data);
          }
        }, {
          key: "candidateFeeRelation",
          value: function candidateFeeRelation(candidateId) {
            var discount = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
            var query = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : null;
            var queryConcat = null;

            if (!query) {
              queryConcat = Object.assign({}, discount);
            } else {
              queryConcat = Object.assign(Object.assign({}, discount), query);
            }

            return this.apiService.get(this.service, "/v1/candidates/".concat(candidateId, "/payments/fee-relation"), queryConcat);
          }
        }, {
          key: "candidateFeeRelationV2",
          value: function candidateFeeRelationV2(candidateId) {
            var discount = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
            var query = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : null;
            var queryConcat = null;

            if (!query) {
              queryConcat = Object.assign({}, discount);
            } else {
              queryConcat = Object.assign(Object.assign({}, discount), query);
            }

            return this.apiService.get(this.service, "/v1/candidates/".concat(candidateId, "/payments/fee-relation-v2"), queryConcat);
          }
        }, {
          key: "candidateFinalPayment",
          value: function candidateFinalPayment(candidateId, body) {
            return this.apiService.post(this.service, "/v1/candidates/".concat(candidateId, "/payments/final"), body);
          }
        }, {
          key: "candidateFinalPaymentV2",
          value: function candidateFinalPaymentV2(candidateId, body) {
            return this.apiService.post(this.service, "/v1/candidates/".concat(candidateId, "/payments/final-v2"), body);
          }
        }, {
          key: "candidatePaymentDetail",
          value: function candidatePaymentDetail(candidateId) {
            return this.apiService.get(this.service, "/v1/candidates/".concat(candidateId, "/payments"));
          }
        }, {
          key: "candidatePaymentDetailV2",
          value: function candidatePaymentDetailV2(candidateId) {
            return this.apiService.get(this.service, "/v1/candidates/".concat(candidateId, "/payments-v2"));
          } // all candidates

        }, {
          key: "candidatesPaymentDetail",
          value: function candidatesPaymentDetail(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, '/v1/fee-relations/paginated', params, true, real);
          }
        }, {
          key: "submitFinalPayment",
          value: function submitFinalPayment(candidateId, data) {
            return this.apiService.put(this.service, "/v1/candidates/".concat(candidateId, "/payments/final"), data);
          }
        }, {
          key: "createFinalPaymentGateway",
          value: function createFinalPaymentGateway(candidateId, data) {
            return this.apiService.put(this.service, "/v1/candidates/".concat(candidateId, "/paymentGateway/createFinalPayment"), data);
          }
        }, {
          key: "getPreSignedUrlPaymentSlip",
          value: function getPreSignedUrlPaymentSlip(candidateId, data) {
            return this.apiService.post(this.service, "/v1/candidates/".concat(candidateId, "/payments/slip"), data);
          }
        }, {
          key: "candidateFiles",
          value: function candidateFiles(candidateId) {
            return this.apiService.get(this.service, "/v1/candidates/".concat(candidateId, "/files"));
          }
        }, {
          key: "uploadCandidateFiles",
          value: function uploadCandidateFiles(candidateId, data) {
            return this.apiService.put(this.service, "/v1/candidates/".concat(candidateId, "/files"), data);
          }
        }, {
          key: "deleteCandidateFile",
          value: function deleteCandidateFile(candidateId, filesId) {
            return this.apiService["delete"](this.service, "/v1/candidates/".concat(candidateId, "/files/").concat(filesId));
          }
        }, {
          key: "deleteCandidate",
          value: function deleteCandidate(candidateId) {
            return this.apiService["delete"](this.service, "/v1/candidates/".concat(candidateId));
          }
        }, {
          key: "cancelCandidate",
          value: function cancelCandidate(candidateId) {
            var data = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
            return this.apiService.patch(this.service, "/v1/candidates/".concat(candidateId, "/cancel"), data);
          }
        }, {
          key: "restoreCandidate",
          value: function restoreCandidate(candidateId) {
            return this.apiService.patch(this.service, "/v1/candidates/".concat(candidateId, "/restore"));
          }
        }, {
          key: "confirmPayment",
          value: function confirmPayment(candidateId, data) {
            return this.apiService.patch(this.service, "/v1/candidates/".concat(candidateId, "/payment"), data);
          }
        }, {
          key: "confirmPaymentV2",
          value: function confirmPaymentV2(candidateId, data) {
            return this.apiService.patch(this.service, "/v1/candidates/".concat(candidateId, "/payment-v2"), data);
          }
        }, {
          key: "confirmDiscount",
          value: function confirmDiscount(candidateId, data) {
            return this.apiService.patch(this.service, "/v1/candidates/".concat(candidateId, "/discount/approval"), data);
          }
        }, {
          key: "resendEmail",
          value: function resendEmail(candidateId, data) {
            return this.apiService.patch(this.service, "/v1/candidates/".concat(candidateId, "/resend"), data);
          }
        }, {
          key: "downloadCandidateProfile",
          value: function downloadCandidateProfile(candidateId) {
            return this.apiService.get(this.service, "/v1/candidates/".concat(candidateId, "/pdf"), null, true, false);
          }
          /** Raw profile PDF (dummy sessions return a generated file; real API returns the file blob). */

        }, {
          key: "downloadCandidateProfileFile",
          value: function downloadCandidateProfileFile(candidateId) {
            return this.apiService.get(this.service, "/v1/candidates/".concat(candidateId, "/pdf"), null, true, false, {
              responseType: 'blob'
            });
          }
        }, {
          key: "exportPDFCandidateProfile",
          value: function exportPDFCandidateProfile(candidateId, data) {
            return this.apiService.postExport("/admission/candidates/".concat(candidateId, "/profile/pdf"), data, {
              responseType: 'blob'
            });
          }
        }, {
          key: "exportPDFCandidateProfileBulkBatch",
          value: function exportPDFCandidateProfileBulkBatch(batchId, data) {
            return this.apiService.postExport("/admission/candidates/pdf/bulk/batch/".concat(batchId), data, {
              responseType: 'blob'
            });
          }
        }, {
          key: "candidateAllowGenerateNIS",
          value: function candidateAllowGenerateNIS(candidateId) {
            return this.apiService.post(this.service, "/v1/candidates/".concat(candidateId, "/allowGenerateNis"));
          }
        }, {
          key: "candidatesAllowGenerateNIS",
          value: function candidatesAllowGenerateNIS(candidates) {
            return this.apiService.patch(this.service, "/v1/candidates/all/allowGenerateNis", candidates);
          }
        }, {
          key: "candidateRegistrationPaymentHistory",
          value: function candidateRegistrationPaymentHistory(candidateId) {
            return this.apiService.get(this.service, "/v1/candidates/".concat(candidateId, "/payments/registration/history"));
          }
        }, {
          key: "candidatesFolderList",
          value: function candidatesFolderList() {
            return this.apiService.get(this.service, "/v1/candidates/folderlist");
          }
        }, {
          key: "candidateToggleAllowManualPayment",
          value: function candidateToggleAllowManualPayment(candidateId, data) {
            return this.apiService.patch(this.service, "/v1/candidates/".concat(candidateId, "/allow-manual-payment"), data);
          }
          /**
           * CANDIDATE [END]
           */

          /**
           * TEST SCHEDULE [START]
           */

        }, {
          key: "scheduleList",
          value: function scheduleList(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, '/v1/schedules', params, true, real);
          }
        }, {
          key: "scheduleAdd",
          value: function scheduleAdd(params) {
            return this.apiService.put(this.service, '/v1/schedules', params);
          }
        }, {
          key: "scheduleAddV2",
          value: function scheduleAddV2(params) {
            return this.apiService.put(this.service, '/v1/schedules-v2', params);
          }
        }, {
          key: "createQuiz",
          value: function createQuiz(idx, params) {
            return this.apiService.post(this.service, '/v1/schedules/create_quiz/' + idx, params);
          }
        }, {
          key: "checkQuiz",
          value: function checkQuiz(idx, params) {
            return this.apiService.post(this.service, '/v1/schedules/check_quiz/' + idx, params);
          }
        }, {
          key: "getFilteredCopyQuiz",
          value: function getFilteredCopyQuiz(idx, params) {
            return this.apiService.post(this.service, '/v1/schedules/filtered_copy_quiz/' + idx, params);
          }
        }, {
          key: "editQuiz",
          value: function editQuiz(idx, params) {
            return this.apiService.post(this.service, '/v1/schedules/edit_quiz/' + idx, params);
          }
        }, {
          key: "scheduleDetail",
          value: function scheduleDetail(id) {
            return this.apiService.get(this.service, "/v1/schedules/".concat(id));
          }
        }, {
          key: "scheduleDelete",
          value: function scheduleDelete(id) {
            return this.apiService["delete"](this.service, "/v1/schedules/".concat(id));
          }
        }, {
          key: "scheduleUpdate",
          value: function scheduleUpdate(id, params) {
            return this.apiService.patch(this.service, "/v1/schedules/".concat(id), params);
          }
        }, {
          key: "scheduleValidateAnnouncement",
          value: function scheduleValidateAnnouncement(id) {
            return this.apiService.get(this.service, "/v1/schedules/announcement/".concat(id));
          }
          /**
           * TEST SCHEDULE [END]
           */

          /**
           * TEST CRITERIA [START]
           */

        }, {
          key: "criteriaList",
          value: function criteriaList(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, '/v1/criterias', params, true, real);
          }
        }, {
          key: "criteriaSelect",
          value: function criteriaSelect(params) {
            return this.apiService.get(this.service, '/v1/criterias/select', params);
          }
        }, {
          key: "criteriaAdd",
          value: function criteriaAdd(params) {
            return this.apiService.put(this.service, '/v1/criterias', params);
          }
        }, {
          key: "criteriaDetail",
          value: function criteriaDetail(params) {
            return this.apiService.post(this.service, "/v1/criterias", params);
          }
        }, {
          key: "criteriaUpdate",
          value: function criteriaUpdate(params) {
            return this.apiService.patch(this.service, "/v1/criterias", params);
          }
        }, {
          key: "criteriaDelete",
          value: function criteriaDelete(id) {
            return this.apiService["delete"](this.service, "/v1/criterias/".concat(id));
          }
        }, {
          key: "criteriaAddFromExisting",
          value: function criteriaAddFromExisting(params) {
            return this.apiService.put(this.service, '/v1/criterias/existing', params);
          }
        }, {
          key: "criteriaCheck",
          value: function criteriaCheck(params) {
            return this.apiService.post(this.service, '/v1/criterias/check', params);
          }
          /**
           * TEST CRITERIA [END]
           */

          /**
           * TEST ATTENDANCE [START]
           */

        }, {
          key: "testAttendanceList",
          value: function testAttendanceList(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, '/v1/test-attendances', params, true, real);
          }
          /**
           * TEST ATTENDANCE [END]
           */

          /**
           * TEST SCORE [START]
           */

        }, {
          key: "scoreList",
          value: function scoreList(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, '/v1/scores', params, true, real);
          }
        }, {
          key: "scoreParticipants",
          value: function scoreParticipants(params) {
            return this.apiService.get(this.service, '/v1/scores/participants', params);
          }
        }, {
          key: "scoreDetail",
          value: function scoreDetail(candidateId, scheduleId) {
            return this.apiService.get(this.service, "/v1/scores/".concat(candidateId, "/").concat(scheduleId));
          }
        }, {
          key: "saveScore",
          value: function saveScore(data) {
            return this.apiService.patch(this.service, '/v1/scores', data);
          }
        }, {
          key: "lmstScoreSync",
          value: function lmstScoreSync(params) {
            return this.apiService.post(this.service, '/v1/scores/sync/lms-teacher', params);
          }
          /**
           * TEST SCORE [END]
           */

          /**
           * ASSESSMENT [START]
           */

        }, {
          key: "assessmentDelete",
          value: function assessmentDelete(assessmentId) {
            return this.apiService["delete"](this.service, "/v1/assessments/".concat(assessmentId));
          }
        }, {
          key: "assessmentsSelect",
          value: function assessmentsSelect(params) {
            return this.apiService.get(this.service, '/v1/assessments/select', params);
          }
          /**
           * ASSESSMENT [END]
           */

        }, {
          key: "candidateFiltered",
          value: function candidateFiltered(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, '/v1/candidates/filtered', params, true, real);
          }
        }, {
          key: "candidateFilteredByStatus",
          value: function candidateFilteredByStatus(params) {
            return this.apiService.get(this.service, '/v1/candidates/filtered/all', params);
          }
        }, {
          key: "candidateGenerateNis",
          value: function candidateGenerateNis(data) {
            return (0, tslib__WEBPACK_IMPORTED_MODULE_9__.__awaiter)(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee5() {
              var token;
              return _regeneratorRuntime().wrap(function _callee5$(_context5) {
                while (1) switch (_context5.prev = _context5.next) {
                  case 0:
                    _context5.next = 2;
                    return this.localStorageService.getItem(_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService.localStorage.token_monolith).toPromise();

                  case 2:
                    token = _context5.sent;
                    return _context5.abrupt("return", this.apiService.post(this.service, '/v1/candidates/process-batched-nis', data));

                  case 4:
                  case "end":
                    return _context5.stop();
                }
              }, _callee5, this);
            }));
          }
        }, {
          key: "candidateGenerateNisMonolith",
          value: function candidateGenerateNisMonolith(data) {
            return (0, tslib__WEBPACK_IMPORTED_MODULE_9__.__awaiter)(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee6() {
              var url;
              return _regeneratorRuntime().wrap(function _callee6$(_context6) {
                while (1) switch (_context6.prev = _context6.next) {
                  case 0:
                    url = this.configService.getClientUrl().concat("/customer/admission/candidate/job/generate-nis"); // const url = `http://notredame.sokrates.local/customer/admission/candidate/job/generate-nis`;

                    return _context6.abrupt("return", this.postMonolith(url, data));

                  case 2:
                  case "end":
                    return _context6.stop();
                }
              }, _callee6, this);
            }));
          }
        }, {
          key: "postMonolith",
          value: function postMonolith(url, data) {
            return (0, tslib__WEBPACK_IMPORTED_MODULE_9__.__awaiter)(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee7() {
              var _this2 = this;

              return _regeneratorRuntime().wrap(function _callee7$(_context7) {
                while (1) switch (_context7.prev = _context7.next) {
                  case 0:
                    _context7.t0 = this.http;
                    _context7.t1 = url;
                    _context7.t2 = data;
                    _context7.next = 5;
                    return this.authService.httpOptionWithTokenMonolith();

                  case 5:
                    _context7.t3 = _context7.sent;
                    return _context7.abrupt("return", _context7.t0.post.call(_context7.t0, _context7.t1, _context7.t2, _context7.t3).pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_10__.catchError)(function (error) {
                      var message = _this2.getMonolithDumpMessage(error);

                      if (message) {
                        return (0, rxjs__WEBPACK_IMPORTED_MODULE_5__.of)({
                          error: 0,
                          result: {
                            status: false,
                            message: message
                          }
                        });
                      }

                      return (0, rxjs__WEBPACK_IMPORTED_MODULE_11__.throwError)(error);
                    })));

                  case 7:
                  case "end":
                    return _context7.stop();
                }
              }, _callee7, this);
            }));
          }
        }, {
          key: "getMonolithDumpMessage",
          value: function getMonolithDumpMessage(error) {
            var response = typeof error.error === 'string' ? error.error : null;

            if (!response || !response.includes('sf-dump-protected') || !response.includes('>message</span>')) {
              return null;
            }

            var match = response.match(/<span class=sf-dump-protected title="Protected property">message<\/span>[\s\S]*?:\s*"(<span[^>]*>)?([\s\S]*?)(<\/span>)?\s*"/);

            if (!match || !match[2]) {
              return null;
            }

            return this.decodeHtmlEntities(this.stripHtmlTags(match[2])).trim();
          }
        }, {
          key: "stripHtmlTags",
          value: function stripHtmlTags(value) {
            return value.replace(/<[^>]*>/g, '');
          }
        }, {
          key: "decodeHtmlEntities",
          value: function decodeHtmlEntities(value) {
            return value.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#039;/g, '\'').replace(/&apos;/g, '\'').replace(/&amp;/g, '&');
          }
          /**
           *  REPORT [START]
           */

        }, {
          key: "reportChart",
          value: function reportChart(params) {
            return this.apiService.get(this.service, '/v1/reports', params);
          }
        }, {
          key: "reportList",
          value: function reportList(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, '/v1/reports/candidate', params, true, real);
          }
        }, {
          key: "reportExportExcel",
          value: function reportExportExcel(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, '/v1/excel/sheet/reports', params, true, real, {
              responseType: 'blob'
            });
          }
          /**
           * REPORT [END]
           */

          /**
           *  CANDIDATE REPORT [START]
           */

        }, {
          key: "candidateReportList",
          value: function candidateReportList(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, '/v1/candidate-reports/paginated', params, true, real);
          }
          /**
           *  CANDIDATE REPORT [END]
           */

          /**
           *  PAYMENT REPORT [START]
           */

        }, {
          key: "paymentReportList",
          value: function paymentReportList(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, '/v1/reports/payment', params, true, real);
          }
        }, {
          key: "finalPaymentExportExcel",
          value: function finalPaymentExportExcel(params) {
            return this.apiService.get(this.service, '/v1/reports/payment/excel', params, true, false, {
              responseType: 'blob'
            });
          }
          /**
           *  PAYMENT REPORT [END]
           */

        }, {
          key: "getPaymentMethods",
          value: function getPaymentMethods(params) {
            return this.apiService.post(this.service, '/v1/payments/method', params);
          }
        }, {
          key: "checkPaymentIntegration",
          value: function checkPaymentIntegration() {
            return this.apiService.get(this.service, '/v1/payments/integrations');
          }
          /** Master bank list for Bank Account select (searchable). */

        }, {
          key: "bankList",
          value: function bankList() {
            var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
            return this.apiService.get(this.service, '/v1/banks', params);
          }
          /** Inquiry rekening → account_holder_name (dummy interceptor / future backend). */

        }, {
          key: "bankAccountInquiry",
          value: function bankAccountInquiry(data) {
            return this.apiService.post(this.service, '/v1/banks/account-inquiry', data);
          }
        }, {
          key: "getAdmissionFeeDetailPayment",
          value: function getAdmissionFeeDetailPayment(id) {
            return this.apiService.get(this.service, "/v1/payments/".concat(id));
          }
        }, {
          key: "getAdmissionFeeDetailPaymentV2",
          value: function getAdmissionFeeDetailPaymentV2(id) {
            return this.apiService.get(this.service, "/v1/payments-v2/".concat(id));
          }
        }, {
          key: "updateAdmissionFeePayment",
          value: function updateAdmissionFeePayment(id) {
            return this.apiService.patch(this.service, "/v1/payments/".concat(id));
          }
        }, {
          key: "updateFeeRelation",
          value: function updateFeeRelation(params) {
            return this.apiService.patch(this.service, "/v1/fee-relations/update", params);
          }
        }, {
          key: "updateFeeRelationV2",
          value: function updateFeeRelationV2(params) {
            return this.apiService.patch(this.service, "/v1/fee-relations/update-v2", params);
          }
        }, {
          key: "createInstallment",
          value: function createInstallment(data) {
            return this.apiService.post(this.service, "/v1/fee-relations/create-installment", data);
          }
        }, {
          key: "admissionFeeTransactions",
          value: function admissionFeeTransactions(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, '/v1/fee-relations', params, true, real);
          }
        }, {
          key: "admissionFeeTransactionsV2",
          value: function admissionFeeTransactionsV2(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, '/v1/fee-relations-v2', params, true, real);
          }
        }, {
          key: "admissionFeeTransactionExportExcel",
          value: function admissionFeeTransactionExportExcel(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, '/v1/fee-relations/excel', params, true, real, {
              responseType: 'blob'
            });
          } // GET ACADEMIC YEAR KHUSUS ADMISSION

        }, {
          key: "getAdmissionAcademicYears",
          value: function getAdmissionAcademicYears() {
            var _this3 = this;

            var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;

            // Jika ada params atau real, tidak menggunakan cache
            if (params || real) {
              return this.apiService.get(this.service, '/v1/academic/select-academic-year', params, true, real);
            } // Jika tidak ada params, gunakan cache


            return this.masterDataCacheService.getCachedData('admission_academic_years', function () {
              return _this3.apiService.get(_this3.service, '/v1/academic/select-academic-year', params, true, real);
            });
          }
        }, {
          key: "getAdmissionAcademicYearsCurrentBased",
          value: function getAdmissionAcademicYearsCurrentBased() {
            var _this4 = this;

            var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;

            // Jika ada params atau real, tidak menggunakan cache
            if (params || real) {
              return this.apiService.get(this.service, '/v1/academic/select-academic-year-current-based', params, true, real);
            } // Jika tidak ada params, gunakan cache


            return this.masterDataCacheService.getCachedData('admission_academic_years_current_based', function () {
              return _this4.apiService.get(_this4.service, '/v1/academic/select-academic-year-current-based', params, true, real);
            });
          } // KEBUTUHAN DATA MULTITENANT

        }, {
          key: "getAdmissionFilteredSchoolLevelAndLocations",
          value: function getAdmissionFilteredSchoolLevelAndLocations() {
            var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.post(this.service, '/v1/academic/select-school-location-list', params, true, real);
          }
        }, {
          key: "getAdmissionAuthlessFilteredSchoolLevelAndLocations",
          value: function getAdmissionAuthlessFilteredSchoolLevelAndLocations() {
            var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            var url = this.configService.getApiUrl(this.service, "/authless/v1/academic/select-school-location-list");
            return this.http.post(url, params);
          }
        }, {
          key: "getAdmissionAuthlessYearLevelBatchQuota",
          value: function getAdmissionAuthlessYearLevelBatchQuota() {
            var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            var url = this.configService.getApiUrl(this.service, "/authless/v1/academic/select-year-level-batch-quota");
            return this.http.post(url, params);
          }
        }, {
          key: "getAdmissionRoomList",
          value: function getAdmissionRoomList() {
            var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, '/v1/asset/select-room-list', params, true, real);
          } // getFilteredSchoolLevels(params: any): Observable<ApiModel<SchoolLevelModel[]>> {
          //   return this.apiService.post(this.service, `${this.basePathAPI}/school-levels`, params);
          // }

        }, {
          key: "getAdmissionFilteredSchoolLevels",
          value: function getAdmissionFilteredSchoolLevels() {
            var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, '/v1/academic/school-levels', params, true, real);
          }
        }, {
          key: "getAdmissionRegistrationSchools",
          value: function getAdmissionRegistrationSchools() {
            return this.apiService.get(this.service, "/v1/academic/school-level-relations/filtered");
          }
        }, {
          key: "getFilteredYearLevels",
          value: function getFilteredYearLevels(param) {
            return this.apiService.post(this.service, "/v1/academic/year-levels/filtered", param);
          }
        }, {
          key: "getFilteredYearLevelsAuthless",
          value: function getFilteredYearLevelsAuthless(param) {
            var url = this.configService.getApiUrl(this.service, "/authless/v1/academic/year-levels/filtered");
            return this.http.post(url, param).pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.tap)(function (error) {
              return console.error('API Error:', error);
            }));
          }
        }, {
          key: "studentSelectOption",
          value: function studentSelectOption(params) {
            return this.apiService.post(this.service, "/v1/student/student-select", params);
          }
        }, {
          key: "studentSelectOptionParent",
          value: function studentSelectOptionParent() {
            var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            return this.apiService.get(this.service, "/v1/student/student-select/parent", params);
          }
        }, {
          key: "getAdditionalCategory",
          value: function getAdditionalCategory() {
            var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            return this.apiService.get(this.service, "/v1/student/additional-category", params);
          } // General data

        }, {
          key: "getReligions",
          value: function getReligions() {
            var _this5 = this;

            var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;

            // Jika ada params, tidak menggunakan cache
            if (params) {
              return this.apiService.get(this.service, '/v1/general/religion-list', params);
            } // Jika tidak ada params, gunakan cache


            return this.masterDataCacheService.getCachedData('admission_religions', function () {
              return _this5.apiService.get(_this5.service, '/v1/general/religion-list', params);
            });
          }
        }, {
          key: "getCountries",
          value: function getCountries() {
            var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            return this.apiService.get(this.service, '/v1/general/country-list', params);
          }
        }, {
          key: "getProvinces",
          value: function getProvinces() {
            var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
            return this.apiService.get(this.service, '/v1/general/province-list', params);
          }
        }, {
          key: "getNationalities",
          value: function getNationalities() {
            var _this6 = this;

            var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;

            // Jika ada params, tidak menggunakan cache
            if (params) {
              return this.apiService.get(this.service, '/v1/general/nationality-list', params);
            } // Jika tidak ada params, gunakan cache


            return this.masterDataCacheService.getCachedData('admission_nationalities', function () {
              return _this6.apiService.get(_this6.service, '/v1/general/nationality-list', params);
            });
          }
        }, {
          key: "getReligion",
          value: function getReligion(religion_id) {
            return this.apiService.get(this.service, "/v1/general/religion-detail/".concat(religion_id));
          }
        }, {
          key: "getCountry",
          value: function getCountry(country_id) {
            return this.apiService.get(this.service, "/v1/general/country-detail/".concat(country_id));
          }
        }, {
          key: "getProvince",
          value: function getProvince(province_id) {
            return this.apiService.get(this.service, "/v1/general/province-detail/".concat(province_id));
          }
        }, {
          key: "getNationality",
          value: function getNationality(nationality_id) {
            return this.apiService.get(this.service, "/v1/general/nationality-detail/".concat(nationality_id));
          } // Admin Service

        }, {
          key: "menuList",
          value: function menuList() {
            return this.apiService.get(this.service, '/v1/admin/menu');
          } // AGREEMENT
          // agreement list

        }, {
          key: "agreementList",
          value: function agreementList(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, '/v1/agreements', params, true, real);
          }
        }, {
          key: "addNewAgreement",
          value: function addNewAgreement(data) {
            return this.apiService.put(this.service, "/v1/agreements/add", data);
          }
        }, {
          key: "deleteAgreementById",
          value: function deleteAgreementById(id) {
            return this.apiService.get(this.service, "/v1/agreements/".concat(id, "/delete"));
          }
        }, {
          key: "loadAgreementMasterDetail",
          value: function loadAgreementMasterDetail(id) {
            return this.apiService.get(this.service, "/v1/agreements/".concat(id, "/master_detail"));
          }
        }, {
          key: "loadAgreementSignaturesDetail",
          value: function loadAgreementSignaturesDetail(agreementMasterId, params) {
            return this.apiService.get(this.service, "/v1/agreements/".concat(agreementMasterId, "/master_detail/signatures"), params);
          }
        }, {
          key: "submitEditAgreement",
          value: function submitEditAgreement(id, data) {
            return this.apiService.put(this.service, "/v1/agreements/".concat(id, "/edit"), data);
          }
        }, {
          key: "agreementListByStatus",
          value: function agreementListByStatus(data) {
            return this.apiService.post(this.service, "/v1/agreements/by_status", data);
          }
        }, {
          key: "decisionAgreement",
          value: function decisionAgreement(candidateId, data, selectedAgreementData) {
            return this.apiService.post(this.service, "/v1/agreements/".concat(candidateId, "/decision/").concat(data), selectedAgreementData);
          }
        }, {
          key: "getAgreementTemplateTagging",
          value: function getAgreementTemplateTagging() {
            return this.apiService.get(this.service, "/v1/agreements/template_tagging");
          } // WAITING LIST

        }, {
          key: "getListWaitingListCandidate",
          value: function getListWaitingListCandidate(params) {
            return this.apiService.get(this.service, "/v1/waiting-list/candidates", params);
          }
        }, {
          key: "postponeCandidate",
          value: function postponeCandidate(data) {
            return this.apiService.post(this.service, "/v1/waiting-list/candidates/postpone", data);
          }
        }, {
          key: "getReRegisterCancelledCandidateList",
          value: function getReRegisterCancelledCandidateList(params) {
            return this.apiService.get(this.service, "/v1/re-register/candidates/cancelled", params);
          }
        }, {
          key: "getReRegisterCandidateListFiltered",
          value: function getReRegisterCandidateListFiltered(params) {
            return this.apiService.get(this.service, "/v1/re-register/candidates", params);
          }
        }, {
          key: "reRegisterCandidates",
          value: function reRegisterCandidates(data) {
            return this.apiService.put(this.service, '/v1/re-register/candidates', data);
          }
        }, {
          key: "candidateReRegisterEdit",
          value: function candidateReRegisterEdit(data) {
            return this.apiService.patch(this.service, '/v1/re-register/candidates', data);
          }
        }, {
          key: "candidateWaitingList",
          value: function candidateWaitingList(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, '/v1/waiting-list/filtered-candidates', params, true, real);
          }
        }, {
          key: "deleteCandidateWaitingList",
          value: function deleteCandidateWaitingList(data) {
            return this.apiService.post(this.service, "/v1/waiting-list/candidates/delete", data);
          }
        }, {
          key: "batchStatus",
          value: function batchStatus(batchId, localTime) {
            return this.apiService.post(this.service, "/v1/batches/".concat(batchId, "/status"), {
              time: localTime
            });
          }
        }, {
          key: "continueWaitingList",
          value: function continueWaitingList(candidateId) {
            return this.apiService.get(this.service, "/v1/waiting-list/candidates/".concat(candidateId, "/continue"));
          }
        }, {
          key: "candidateWaitingListExportExcel",
          value: function candidateWaitingListExportExcel(params) {
            return this.apiService.get(this.service, '/export/v1/waiting-list/candidates/excel', params, true, false, {
              responseType: 'blob'
            });
          }
        }, {
          key: "deleteQuizDraft",
          value: function deleteQuizDraft(params) {
            return this.apiService.post(this.service, '/v1/schedules/delete-quiz', params);
          }
        }, {
          key: "checkSteps",
          value: function checkSteps(candidateId, step) {
            return this.apiService.get(this.service, "/v1/candidates/".concat(candidateId, "/check-steps/").concat(step));
          }
        }, {
          key: "customFormCreate",
          value: function customFormCreate(data) {
            return this.apiService.put(this.service, '/v1/custom-form', data);
          }
        }, {
          key: "customFormUpdate",
          value: function customFormUpdate(formId, data) {
            return this.apiService.patch(this.service, "/v1/custom-form/".concat(formId), data);
          }
        }, {
          key: "customFormDetail",
          value: function customFormDetail(formId) {
            return this.apiService.get(this.service, "/v1/custom-form/".concat(formId));
          }
        }, {
          key: "customFormList",
          value: function customFormList(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, '/v1/custom-form', params, true, real);
          }
        }, {
          key: "customFormDelete",
          value: function customFormDelete(formId) {
            return this.apiService["delete"](this.service, "/v1/custom-form/".concat(formId));
          }
        }, {
          key: "addToWaitingList",
          value: function addToWaitingList(data) {
            return this.apiService.post(this.service, "/v1/waiting-list/test-result/candidates/add", data);
          }
        }, {
          key: "finalPaymentStatusSync",
          value: function finalPaymentStatusSync(params) {
            return this.apiService.post(this.service, "/v1/candidates/payments/final/status-sync", params);
          }
        }, {
          key: "getGeneratedNisPreview",
          value: function getGeneratedNisPreview(param) {
            return this.apiService.post(this.service, this.urlTenantHostnameV1 + '/candidates/generate-unique-nis', param);
          } // kebutuhan reset password

        }, {
          key: "resetPasswordRequest",
          value: function resetPasswordRequest(data) {
            var url = this.configService.getApiUrl(this.service, "/authless/v1/reset-password/request");
            return this.http.post(url, data);
          }
        }, {
          key: "resetPassword",
          value: function resetPassword(data) {
            var url = this.configService.getApiUrl(this.service, "/authless/v1/reset-password");
            return this.http.post(url, data);
          }
        }]);
      }();

      _AdmissionService.ɵfac = function AdmissionService_Factory(t) {
        return new (t || _AdmissionService)(_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_13__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_14__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinject"](_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinject"](_auth_service__WEBPACK_IMPORTED_MODULE_1__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinject"](_api_service__WEBPACK_IMPORTED_MODULE_2__.ApiService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinject"](_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_3__.LocalStorageService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinject"](_master_data_cache_service__WEBPACK_IMPORTED_MODULE_4__.MasterDataCacheService));
      };

      _AdmissionService.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdefineInjectable"]({
        token: _AdmissionService,
        factory: _AdmissionService.ɵfac,
        providedIn: 'root'
      });
      /***/
    },

    /***/
    92668:
    /*!********************************************************!*\
      !*** ./src/app/@core/api/master-data-cache.service.ts ***!
      \********************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "MasterDataCacheService": function MasterDataCacheService() {
          return (
            /* binding */
            _MasterDataCacheService
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! rxjs/operators */
      12277);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /**
       * Generic Cache Service untuk master data yang tidak membutuhkan parameter
       * Menghindari multiple API calls untuk data yang jarang berubah
       *
       * Cache akan expired setiap hari pada jam 23:59:59
       *
       * @example
       * // Dalam service yang menggunakan cache:
       * getMenuList(): Observable<ApiModel<any>> {
       *   return this.masterDataCacheService.getCachedData(
       *     'menuList',
       *     () => this.apiService.get(this.service, '/api/v1/menu')
       *   );
       * }
       */


      var _MasterDataCacheService = /*#__PURE__*/function () {
        function _MasterDataCacheService() {
          _classCallCheck(this, _MasterDataCacheService);

          this.caches = new Map();
          this.lastFetchTimes = new Map();
        }
        /**
         * Get end of day timestamp (23:59:59.999)
         * @returns Timestamp untuk akhir hari ini
         */


        return _createClass(_MasterDataCacheService, [{
          key: "getEndOfDayTimestamp",
          value: function getEndOfDayTimestamp() {
            var now = new Date();
            var endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);
            return endOfDay.getTime();
          }
          /**
           * Check if cache is still valid (not expired)
           * Cache expired setiap hari pada jam 23:59:59
           * @param lastFetch - Timestamp terakhir fetch
           * @returns true jika cache masih valid
           */

        }, {
          key: "isCacheStillValid",
          value: function isCacheStillValid(lastFetch) {
            var now = Date.now(); // Jika lastFetch adalah 0, cache tidak valid

            if (lastFetch === 0) {
              return false;
            } // Jika sekarang sudah melewati end of day dari lastFetch, cache expired


            var lastFetchDate = new Date(lastFetch);
            var lastFetchEndOfDay = new Date(lastFetchDate.getFullYear(), lastFetchDate.getMonth(), lastFetchDate.getDate(), 23, 59, 59, 999).getTime(); // Cache valid jika sekarang masih di hari yang sama dengan lastFetch

            return now <= lastFetchEndOfDay;
          }
          /**
           * Get cached data or fetch fresh data if cache is expired
           * Cache akan expired setiap hari pada jam 23:59:59
           * @param cacheKey - Unique key untuk cache
           * @param fetchFn - Function untuk fetch data dari API
           * @param forceRefresh - Force refresh cache
           * @returns Observable dengan data
           */

        }, {
          key: "getCachedData",
          value: function getCachedData(cacheKey, fetchFn) {
            var forceRefresh = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
            var lastFetch = this.lastFetchTimes.get(cacheKey) || 0;
            var cachedData = this.caches.get(cacheKey); // Jika cache masih valid dan tidak force refresh

            if (!forceRefresh && cachedData && this.isCacheStillValid(lastFetch)) {
              var currentTime = new Date();
              var todayEndOfDay = new Date(currentTime.getFullYear(), currentTime.getMonth(), currentTime.getDate(), 23, 59, 59);
              var timeUntilExpiry = todayEndOfDay.getTime() - currentTime.getTime();
              var hoursUntilExpiry = Math.floor(timeUntilExpiry / (1000 * 60 * 60));
              var minutesUntilExpiry = Math.floor(timeUntilExpiry % (1000 * 60 * 60) / (1000 * 60)); // tslint:disable-next-line:no-console

              console.log("[MasterDataCache] Using cached data for: ".concat(cacheKey, " (expires in ").concat(hoursUntilExpiry, "h ").concat(minutesUntilExpiry, "m)"));
              return cachedData;
            } // Fetch data baru dan cache


            var now = Date.now();
            var endOfDay = new Date();
            endOfDay.setHours(23, 59, 59, 999); // tslint:disable-next-line:no-console

            console.log("[MasterDataCache] Fetching fresh data from API for: ".concat(cacheKey, " (will expire at ").concat(endOfDay.toLocaleTimeString(), ")"));
            this.lastFetchTimes.set(cacheKey, now);
            var data$ = fetchFn().pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_0__.shareReplay)(1));
            this.caches.set(cacheKey, data$);
            return data$;
          }
          /**
           * Clear specific cache by key
           */

        }, {
          key: "clearCache",
          value: function clearCache(cacheKey) {
            // tslint:disable-next-line:no-console
            console.log("[MasterDataCache] Cache cleared for: ".concat(cacheKey));
            this.caches["delete"](cacheKey);
            this.lastFetchTimes["delete"](cacheKey);
          }
          /**
           * Clear all caches
           */

        }, {
          key: "clearAllCaches",
          value: function clearAllCaches() {
            // tslint:disable-next-line:no-console
            console.log('[MasterDataCache] All caches cleared');
            this.caches.clear();
            this.lastFetchTimes.clear();
          }
          /**
           * Check if cache is valid for specific key
           * Cache valid jika masih di hari yang sama
           */

        }, {
          key: "isCacheValid",
          value: function isCacheValid(cacheKey) {
            var lastFetch = this.lastFetchTimes.get(cacheKey) || 0;
            return this.caches.has(cacheKey) && this.isCacheStillValid(lastFetch);
          }
          /**
           * Get all cache keys
           */

        }, {
          key: "getCacheKeys",
          value: function getCacheKeys() {
            return Array.from(this.caches.keys());
          }
          /**
           * Get cache statistics
           * Includes time until expiry (end of day)
           */

        }, {
          key: "getCacheStats",
          value: function getCacheStats() {
            var _this7 = this;

            var now = Date.now();
            return Array.from(this.caches.keys()).map(function (key) {
              var lastFetch = _this7.lastFetchTimes.get(key) || 0;

              var valid = _this7.isCacheValid(key);

              var expiresAt;

              if (valid && lastFetch > 0) {
                var lastFetchDate = new Date(lastFetch);
                var endOfDay = new Date(lastFetchDate.getFullYear(), lastFetchDate.getMonth(), lastFetchDate.getDate(), 23, 59, 59, 999);
                expiresAt = endOfDay.toLocaleString();
              }

              return {
                key: key,
                age: now - lastFetch,
                valid: valid,
                expiresAt: expiresAt
              };
            });
          }
        }]);
      }();

      _MasterDataCacheService.ɵfac = function MasterDataCacheService_Factory(t) {
        return new (t || _MasterDataCacheService)();
      };

      _MasterDataCacheService.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
        token: _MasterDataCacheService,
        factory: _MasterDataCacheService.ɵfac,
        providedIn: 'root'
      });
      /***/
    },

    /***/
    32623:
    /*!********************************************!*\
      !*** ./src/app/@core/guards/auth.guard.ts ***!
      \********************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AuthGuard": function AuthGuard() {
          return (
            /* binding */
            _AuthGuard
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! rxjs */
      7535);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! rxjs/operators */
      88561);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! rxjs/operators */
      72072);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _api_auth_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../api/auth.service */
      20586);
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _utils_local_storage_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../utils/local-storage.service */
      74216);
      /**
       * AuthGuard - Simplified version
       *
       * Caching logic has been moved to AuthService.check()
       * This guard now only handles routing logic
       */


      var _AuthGuard = /*#__PURE__*/function () {
        function _AuthGuard(authService, router, localStorageService, route) {
          _classCallCheck(this, _AuthGuard);

          this.authService = authService;
          this.router = router;
          this.localStorageService = localStorageService;
          this.route = route;
        }

        return _createClass(_AuthGuard, [{
          key: "canActivate",
          value: function canActivate(next, state) {
            var _this8 = this;

            if (next.queryParams['token']) {
              return true;
            } // AuthService.check() now handles caching internally


            return this.authService.check('auth-guard').pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)(function (res) {
              if (res && res.status) {
                return true;
              }

              throw (0, rxjs__WEBPACK_IMPORTED_MODULE_3__.throwError)('error');
            }), (0, rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.catchError)(function (err) {
              _this8.authService.clearCheckCache(); // Clear cache on error


              _this8.localStorageService.clear();

              _this8.router.navigate(['/auth/login']);

              throw err;
            }));
          }
        }, {
          key: "canActivateChild",
          value: function canActivateChild(childRoute, state) {
            var _this9 = this;

            // AuthService.check() now handles caching internally
            return this.authService.check('auth-guard-child').pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)(function (res) {
              if (res && res.status) {
                return true;
              }

              throw (0, rxjs__WEBPACK_IMPORTED_MODULE_3__.throwError)('error');
            }), (0, rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.catchError)(function (err) {
              _this9.authService.clearCheckCache(); // Clear cache on error


              _this9.localStorageService.clear();

              _this9.router.navigate(['/auth/login']);

              throw err;
            }));
          }
        }]);
      }();

      _AuthGuard.ɵfac = function AuthGuard_Factory(t) {
        return new (t || _AuthGuard)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_api_auth_service__WEBPACK_IMPORTED_MODULE_0__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_1__.LocalStorageService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.ActivatedRoute));
      };

      _AuthGuard.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjectable"]({
        token: _AuthGuard,
        factory: _AuthGuard.ɵfac,
        providedIn: 'root'
      });
      /***/
    }
  }]);
})();