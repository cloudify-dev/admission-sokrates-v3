(function () {
  function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == typeof h && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(typeof e + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }

  function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }

  function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }

  function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }

  function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }

  function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }

  (self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["default-src_app_core_api_academic_service_ts-src_app_theme_components_select-options_school-l-b17358"], {
    /***/
    99013:
    /*!***********************************************!*\
      !*** ./src/app/@core/api/academic.service.ts ***!
      \***********************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AcademicService": function AcademicService() {
          return (
            /* binding */
            _AcademicService
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_common_http__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @angular/common/http */
      31887);
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _utils_config_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../utils/config.service */
      95698);
      /* harmony import */


      var _utils_local_storage_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../utils/local-storage.service */
      74216);
      /* harmony import */


      var _api_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./api.service */
      66948);
      /* harmony import */


      var _master_data_cache_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ./master-data-cache.service */
      92668);

      var _AcademicService = /*#__PURE__*/function () {
        function _AcademicService(http, router, configService, localStorageService, apiService, masterDataCacheService) {
          _classCallCheck(this, _AcademicService);

          this.http = http;
          this.router = router;
          this.configService = configService;
          this.localStorageService = localStorageService;
          this.apiService = apiService;
          this.masterDataCacheService = masterDataCacheService;
          this.service = 'academic-http';
          this.basePathAPI = '/api/v2';
          this.basePathAuthless = '/authless/v2';
        } // SCHOOL
        // MASTER
        // PATHWAY


        return _createClass(_AcademicService, [{
          key: "schoolMasterGetPathwayList",
          value: function schoolMasterGetPathwayList(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/master/pathways"), params, true, real);
          }
        }, {
          key: "schoolMasterGetPathwayDetail",
          value: function schoolMasterGetPathwayDetail(id) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/master/pathways/").concat(id));
          }
        }, {
          key: "schoolMasterUpdatePathway",
          value: function schoolMasterUpdatePathway(id, data) {
            return this.apiService.patch(this.service, "".concat(this.basePathAPI, "/master/pathways/").concat(id), data);
          }
        }, {
          key: "schoolMasterCreatePathway",
          value: function schoolMasterCreatePathway(data) {
            return this.apiService.put(this.service, "".concat(this.basePathAPI, "/master/pathways"), data);
          }
        }, {
          key: "schoolMasterDeletePathway",
          value: function schoolMasterDeletePathway(id) {
            return this.apiService["delete"](this.service, "".concat(this.basePathAPI, "/master/pathways/").concat(id));
          } // PERIOD

        }, {
          key: "schoolMasterGetPeriodList",
          value: function schoolMasterGetPeriodList(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/master/periods"), params, true, real);
          }
        }, {
          key: "schoolMasterGetPeriodDetail",
          value: function schoolMasterGetPeriodDetail(id) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/master/periods/").concat(id));
          }
        }, {
          key: "schoolMasterUpdatePeriod",
          value: function schoolMasterUpdatePeriod(id, data) {
            return this.apiService.patch(this.service, "".concat(this.basePathAPI, "/master/periods/").concat(id), data);
          }
        }, {
          key: "schoolMasterCreatePeriod",
          value: function schoolMasterCreatePeriod(data) {
            return this.apiService.put(this.service, "".concat(this.basePathAPI, "/master/periods"), data);
          }
        }, {
          key: "schoolMasterDeletePeriod",
          value: function schoolMasterDeletePeriod(id) {
            return this.apiService["delete"](this.service, "".concat(this.basePathAPI, "/master/periods/").concat(id));
          } // SCHOOL LEVEL

        }, {
          key: "masterSchoolLevelList",
          value: function masterSchoolLevelList(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/master/school-levels"), params, true, real);
          }
        }, {
          key: "masterSchoolLevelDetail",
          value: function masterSchoolLevelDetail(id) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/master/school-levels/").concat(id));
          }
        }, {
          key: "masterSchoolLevelCreate",
          value: function masterSchoolLevelCreate(data) {
            return this.apiService.put(this.service, "".concat(this.basePathAPI, "/master/school-levels"), data);
          }
        }, {
          key: "masterSchoolLevelUpdate",
          value: function masterSchoolLevelUpdate(id, data) {
            return this.apiService.patch(this.service, "".concat(this.basePathAPI, "/master/school-levels/").concat(id), data);
          }
        }, {
          key: "masterSchoolLevelDelete",
          value: function masterSchoolLevelDelete(id) {
            return this.apiService["delete"](this.service, "".concat(this.basePathAPI, "/master/school-levels/").concat(id));
          } // SUBJECT

        }, {
          key: "schoolMasterSubjectCreate",
          value: function schoolMasterSubjectCreate(data) {
            return this.apiService.put(this.service, "".concat(this.basePathAPI, "/master/subjects"), data);
          }
        }, {
          key: "schoolMasterSubjectDetail",
          value: function schoolMasterSubjectDetail(id) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/master/subjects/").concat(id));
          }
        }, {
          key: "schoolMasterSubjectUpdate",
          value: function schoolMasterSubjectUpdate(id, data) {
            return this.apiService.patch(this.service, "".concat(this.basePathAPI, "/master/subjects/").concat(id), data);
          }
        }, {
          key: "schoolMasterSubjectList",
          value: function schoolMasterSubjectList(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/master/subjects"), params, true, real);
          }
        }, {
          key: "schoolMasterSubjectCheck",
          value: function schoolMasterSubjectCheck(id) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/master/subjects/").concat(id, "/check"));
          }
        }, {
          key: "schoolMasterSubjectDelete",
          value: function schoolMasterSubjectDelete(id) {
            return this.apiService["delete"](this.service, "".concat(this.basePathAPI, "/master/subjects/").concat(id));
          } // YEAR LEVEL

        }, {
          key: "masterYearLevelList",
          value: function masterYearLevelList(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/master/year-levels"), params, true, real);
          }
        }, {
          key: "masterYearLevelDetail",
          value: function masterYearLevelDetail(id) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/master/year-levels/").concat(id));
          }
        }, {
          key: "masterYearLevelCreate",
          value: function masterYearLevelCreate(data) {
            return this.apiService.put(this.service, "".concat(this.basePathAPI, "/master/year-levels"), data);
          }
        }, {
          key: "masterYearLevelUpdate",
          value: function masterYearLevelUpdate(id, data) {
            return this.apiService.patch(this.service, "".concat(this.basePathAPI, "/master/year-levels/").concat(id), data);
          }
        }, {
          key: "masterYearLevelDelete",
          value: function masterYearLevelDelete(id) {
            return this.apiService["delete"](this.service, "".concat(this.basePathAPI, "/master/year-levels/").concat(id));
          } // SCHOOL-MAPPING

        }, {
          key: "getAcademicData",
          value: function getAcademicData(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/school-mappings"), params);
          }
        }, {
          key: "getAcademicDataDetail",
          value: function getAcademicDataDetail(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/school-mappings/").concat(params), params);
          }
        }, {
          key: "saveAcademicData",
          value: function saveAcademicData(academicData) {
            return this.apiService.put(this.service, "".concat(this.basePathAPI, "/school-mappings"), academicData);
          }
        }, {
          key: "academicDataExportExcel",
          value: function academicDataExportExcel(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/school-mappings/excel"), params, true, false, {
              responseType: 'blob'
            });
          }
        }, {
          key: "updateAcademicData",
          value: function updateAcademicData(params) {
            return this.apiService.patch(this.service, "".concat(this.basePathAPI, "/school-mappings"), params);
          }
        }, {
          key: "deleteAcademicData",
          value: function deleteAcademicData(params) {
            return this.apiService["delete"](this.service, "".concat(this.basePathAPI, "/school-mappings/").concat(params.id, "/").concat(params.name));
          }
        }, {
          key: "deleteAcademicDataBySchoolId",
          value: function deleteAcademicDataBySchoolId(schoolId) {
            return this.apiService["delete"](this.service, "".concat(this.basePathAPI, "/school-mappings/").concat(schoolId));
          } // SCHOOL-SETTING
          // ACADEMIC-CALENDAR

        }, {
          key: "getAcademicCalendarList",
          value: function getAcademicCalendarList(param) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/academic-calendars"), param);
          }
        }, {
          key: "checkAcademicCalendar",
          value: function checkAcademicCalendar(params) {
            return this.apiService.post(this.service, "".concat(this.basePathAPI, "/academic-calendars/check"), params);
          }
        }, {
          key: "academicCalendarExportExcel",
          value: function academicCalendarExportExcel(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/academic-calendars/excel"), params, true, false, {
              responseType: 'blob'
            });
          }
        }, {
          key: "getAcademicYears",
          value: function getAcademicYears() {
            var _this = this;

            return this.masterDataCacheService.getCachedData('academic_years', function () {
              return _this.apiService.get(_this.service, "".concat(_this.basePathAPI, "/academic-calendars/select"));
            });
          }
        }, {
          key: "getCurrentAcademicYear",
          value: function getCurrentAcademicYear() {
            var _this2 = this;

            return this.masterDataCacheService.getCachedData('academic_current_year', function () {
              return _this2.apiService.get(_this2.service, "".concat(_this2.basePathAPI, "/academic-calendars/current"));
            });
          }
        }, {
          key: "saveAcademicCalendar",
          value: function saveAcademicCalendar(data) {
            return this.apiService.post(this.service, "".concat(this.basePathAPI, "/academic-calendars"), data);
          }
        }, {
          key: "getAcademicCalendarDetail",
          value: function getAcademicCalendarDetail(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/academic-calendars/").concat(params));
          }
        }, {
          key: "updateAcademicCalendar",
          value: function updateAcademicCalendar(data) {
            return this.apiService.patch(this.service, "".concat(this.basePathAPI, "/academic-calendars"), data);
          }
        }, {
          key: "deleteAcademicCalendar",
          value: function deleteAcademicCalendar(academicCalendarId) {
            return this.apiService["delete"](this.service, "".concat(this.basePathAPI, "/academic-calendars/").concat(academicCalendarId));
          } // SUBJECT

        }, {
          key: "schoolSettingSubjectExportExcel",
          value: function schoolSettingSubjectExportExcel(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/subjects/excel"), params, true, false, {
              responseType: 'blob'
            });
          }
        }, {
          key: "schoolSettingSubjectList",
          value: function schoolSettingSubjectList(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/subjects"), params, true);
          }
        }, {
          key: "schoolSettingSubjectSave",
          value: function schoolSettingSubjectSave(data) {
            return this.apiService.put(this.service, "".concat(this.basePathAPI, "/subjects"), data);
          }
        }, {
          key: "schoolSettingSubjectAddFromExisting",
          value: function schoolSettingSubjectAddFromExisting(data) {
            return this.apiService.put(this.service, "".concat(this.basePathAPI, "/subjects/existing"), data);
          }
        }, {
          key: "schoolSettingSubjectDetail",
          value: function schoolSettingSubjectDetail(subject_id) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/subjects/").concat(subject_id));
          }
        }, {
          key: "schoolSettingSubjectUpdate",
          value: function schoolSettingSubjectUpdate(subject_id, data) {
            return this.apiService.patch(this.service, "".concat(this.basePathAPI, "/subjects/").concat(subject_id), data);
          }
        }, {
          key: "schoolSettingSubjectDelete",
          value: function schoolSettingSubjectDelete(subject_id) {
            return this.apiService["delete"](this.service, "".concat(this.basePathAPI, "/subjects/").concat(subject_id));
          } // SCHOOL-SCHEDULING
          // CLASS-ALLOCATION

        }, {
          key: "getFilteredClassesPaged",
          value: function getFilteredClassesPaged(param) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/classes"), param);
          }
        }, {
          key: "getClasses",
          value: function getClasses(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/classes"), params);
          }
        }, {
          key: "generateStudents",
          value: function generateStudents(param) {
            return this.apiService.post(this.service, "".concat(this.basePathAPI, "/classes/generate-students"), param);
          }
        }, {
          key: "saveClass",
          value: function saveClass(data) {
            return this.apiService.put(this.service, "".concat(this.basePathAPI, "/classes"), data);
          }
        }, {
          key: "updateClass",
          value: function updateClass(data, id) {
            return this.apiService.patch(this.service, "".concat(this.basePathAPI, "/classes/").concat(id), data);
          }
        }, {
          key: "deleteClass",
          value: function deleteClass(id) {
            return this.apiService["delete"](this.service, "".concat(this.basePathAPI, "/classes/").concat(id));
          }
        }, {
          key: "classAllocationExportExcel",
          value: function classAllocationExportExcel(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/classes/excel"), params, true, false, {
              responseType: 'blob'
            });
          }
        }, {
          key: "getClassAllocationDetail",
          value: function getClassAllocationDetail(classId) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/classes/").concat(classId));
          }
        }, {
          key: "classMigrate",
          value: function classMigrate(data) {
            return this.apiService.post(this.service, "".concat(this.basePathAPI, "/classes/classes/migrate"), data);
          } // SPECIAL-SUBJECT-ALLOCATION

        }, {
          key: "getSpecialSubjectAllocationListFiltered",
          value: function getSpecialSubjectAllocationListFiltered(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/special-subject-allocations/filtered"), params, true);
          }
        }, {
          key: "getSpecialSubjectAllocationDetail",
          value: function getSpecialSubjectAllocationDetail(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/special-subject-allocations/").concat(params.staff_id, "/").concat(params.subject_id, "/").concat(params.class_name));
          }
        }, {
          key: "getSpecialSubjectAllocationOptionList",
          value: function getSpecialSubjectAllocationOptionList(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/special-subject-allocations/select"), params);
          }
        }, {
          key: "createSpecialSubjectAllocation",
          value: function createSpecialSubjectAllocation(data) {
            return this.apiService.put(this.service, "".concat(this.basePathAPI, "/special-subject-allocations"), data);
          }
        }, {
          key: "createExistingSpecialSubjectAllocation",
          value: function createExistingSpecialSubjectAllocation(data) {
            return this.apiService.put(this.service, "".concat(this.basePathAPI, "/special-subject-allocations/existing"), data);
          }
        }, {
          key: "specialSubjectExportExcel",
          value: function specialSubjectExportExcel(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/special-subject-allocations/excel"), params, true, false, {
              responseType: 'blob'
            });
          }
        }, {
          key: "updateSpecialSubjectAllocation",
          value: function updateSpecialSubjectAllocation(data, params) {
            return this.apiService.patch(this.service, "".concat(this.basePathAPI, "/special-subject-allocations/").concat(params.staff_id, "/").concat(params.subject_id, "/").concat(params.class_name), data);
          }
        }, {
          key: "deleteSpecialSubjectAllocation",
          value: function deleteSpecialSubjectAllocation(data) {
            return this.apiService["delete"](this.service, "".concat(this.basePathAPI, "/special-subject-allocations/").concat(data.staff_id, "/").concat(data.subject_id, "/").concat(data.class_name));
          }
        }, {
          key: "generateStudentsForSpecialSubjectAllocation",
          value: function generateStudentsForSpecialSubjectAllocation(data) {
            return this.apiService.post(this.service, "".concat(this.basePathAPI, "/special-subject-allocations/generate"), data);
          } // TEACHER-SUBJECT

        }, {
          key: "teacherSubjectList",
          value: function teacherSubjectList(params) {
            return this.apiService.post(this.service, "".concat(this.basePathAPI, "/teacher-subjects"), params);
          }
        }, {
          key: "teacherSubjectDetail",
          value: function teacherSubjectDetail(teacher_subject_id) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/teacher-subjects/").concat(teacher_subject_id));
          }
        }, {
          key: "teacherSubjectCreate",
          value: function teacherSubjectCreate(data) {
            return this.apiService.put(this.service, "".concat(this.basePathAPI, "/teacher-subjects"), data);
          }
        }, {
          key: "teacherSubjectCreateExisting",
          value: function teacherSubjectCreateExisting(data) {
            return this.apiService.put(this.service, "".concat(this.basePathAPI, "/teacher-subjects/existing"), data);
          }
        }, {
          key: "teacherSubjectUpdate",
          value: function teacherSubjectUpdate(teacher_subject_id, data) {
            return this.apiService.patch(this.service, "".concat(this.basePathAPI, "/teacher-subjects/").concat(teacher_subject_id), data);
          }
        }, {
          key: "teacherSubjectDelete",
          value: function teacherSubjectDelete(teacher_subject_id) {
            return this.apiService["delete"](this.service, "".concat(this.basePathAPI, "/teacher-subjects/").concat(teacher_subject_id));
          }
        }, {
          key: "teacherSubjectExportExcel",
          value: function teacherSubjectExportExcel(params) {
            return this.apiService.post(this.service, "".concat(this.basePathAPI, "/teacher-subjects/excel"), params, true, false, {
              responseType: 'blob'
            });
          }
        }, {
          key: "filteredTeacherSelectOption",
          value: function filteredTeacherSelectOption(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/teacher-subjects/select/filtered"), params);
          }
        }, {
          key: "teacherSelectOption",
          value: function teacherSelectOption(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/teacher-subjects/select"), params);
          } // AUTHLESS

        }, {
          key: "getAuthlessFilteredSchoolLevelAndLocations",
          value: function getAuthlessFilteredSchoolLevelAndLocations(params) {
            var url = this.configService.getApiUrl(this.service, "".concat(this.basePathAuthless, "/school-level-relations/internal/filtered"));
            return this.http.post(url, params);
          } // UTILITIES
          // ACADEMIC
          // CLASS

        }, {
          key: "selectClass",
          value: function selectClass(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/classes/select"), params);
          }
        }, {
          key: "classGetStudents",
          value: function classGetStudents(classId) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/classes/").concat(classId, "/students"));
          }
        }, {
          key: "classesGetStudents",
          value: function classesGetStudents(classIds) {
            return this.apiService.post(this.service, "".concat(this.basePathAPI, "/classes/students"), classIds);
          }
        }, {
          key: "getStudentClassMember",
          value: function getStudentClassMember(id) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/classes/").concat(id, "/students"));
          }
        }, {
          key: "classNameCheck",
          value: function classNameCheck(data) {
            return this.apiService.post(this.service, "".concat(this.basePathAPI, "/classes/name/check"), data);
          }
        }, {
          key: "getClassSelectOptions",
          value: function getClassSelectOptions(data) {
            return this.apiService.post(this.service, "".concat(this.basePathAPI, "/classes/select-option-students"), data);
          } // SUBJECT

        }, {
          key: "checkSubject",
          value: function checkSubject(params) {
            return this.apiService.post(this.service, "".concat(this.basePathAPI, "/subjects/check"), params);
          }
        }, {
          key: "subjectSelectOption",
          value: function subjectSelectOption(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/subjects/select"), params);
          }
        }, {
          key: "schoolSettingMasterSubjectsList",
          value: function schoolSettingMasterSubjectsList() {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/subjects/master/select"));
          } // redundant dengan schoolSettingMasterSubjectsList

        }, {
          key: "getFilteredMasterSubjects",
          value: function getFilteredMasterSubjects(param) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/subjects/master/select"), param);
          } // PATHWAY

        }, {
          key: "getPathways",
          value: function getPathways() {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/pathways"));
          }
        }, {
          key: "getPathwaysFiltered",
          value: function getPathwaysFiltered(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/pathways/filtered"), params);
          }
        }, {
          key: "getFilteredPathways",
          value: function getFilteredPathways(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/pathways/filtered"), params);
          } // PERIOD

        }, {
          key: "getPeriodByAcademicYear",
          value: function getPeriodByAcademicYear(params) {
            return this.apiService.post(this.service, "".concat(this.basePathAPI, "/periods/filtered"), params);
          }
        }, {
          key: "getPeriodGroups",
          value: function getPeriodGroups() {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/periods/groups"));
          } // SCHOOL

        }, {
          key: "getFilteredSchools",
          value: function getFilteredSchools(params) {
            return this.apiService.post(this.service, "".concat(this.basePathAPI, "/schools"), params);
          } // SCHOOL LEVEL

        }, {
          key: "getAllSchoolLevels",
          value: function getAllSchoolLevels(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/school-levels/all"), params);
          }
        }, {
          key: "getFilteredSchoolLevels",
          value: function getFilteredSchoolLevels(params) {
            return this.apiService.post(this.service, "".concat(this.basePathAPI, "/school-levels"), params);
          } // SCHOOL LOCATION

        }, {
          key: "getFilteredSchoolLevelRelations",
          value: function getFilteredSchoolLevelRelations() {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/school-level-relations/select"));
          }
        }, {
          key: "getSchoolLocations",
          value: function getSchoolLocations(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/school-locations"), params);
          } // SCHOOL LEVEL RELATION

        }, {
          key: "getFilteredSchoolLevelAndLocations",
          value: function getFilteredSchoolLevelAndLocations(param) {
            return this.apiService.post(this.service, "".concat(this.basePathAPI, "/school-level-relations/locations"), param);
          } // YEAR LEVEL

        }, {
          key: "getFilteredRelationsYearLevels",
          value: function getFilteredRelationsYearLevels(param) {
            return this.apiService.post(this.service, "".concat(this.basePathAPI, "/year-levels/filtered-relations"), param);
          }
        }, {
          key: "getFirstYearLevelOrderNumbers",
          value: function getFirstYearLevelOrderNumbers(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/year-levels/ordered"), params);
          }
        }, {
          key: "getYearLevels",
          value: function getYearLevels() {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/year-levels"));
          }
        }, {
          key: "getFilteredYearLevels",
          value: function getFilteredYearLevels(param) {
            return this.apiService.post(this.service, "".concat(this.basePathAPI, "/year-levels/filtered"), param);
          } // ADMISSION

        }, {
          key: "getAdmissionRegistrationSchools",
          value: function getAdmissionRegistrationSchools() {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/admissions/school-level-relations/filtered"));
          }
        }, {
          key: "admissionSchoolDestinations",
          value: function admissionSchoolDestinations() {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/admissions/school-level-relations/destinations"));
          } // ATTENDANCE

        }, {
          key: "getCurrentDayAcademicYear",
          value: function getCurrentDayAcademicYear() {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/attendances/current"));
          }
        }, {
          key: "subjectSelectAttendanceSession",
          value: function subjectSelectAttendanceSession(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/attendances/subjects/attendance-sessions"), params);
          }
        }, {
          key: "classSelectAttendanceSession",
          value: function classSelectAttendanceSession(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/attendances/classes/attendance-sessions/select"), params);
          }
        }, {
          key: "academicStartEndDate",
          value: function academicStartEndDate(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/attendances/date"), params);
          }
        }, {
          key: "academicCalendarManagementReportAttendanceSummary",
          value: function academicCalendarManagementReportAttendanceSummary(classId) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/attendances/").concat(classId));
          } // EXCUL

        }, {
          key: "selectClassMasterExcul",
          value: function selectClassMasterExcul(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/exculs/classes"), params);
          }
        }, {
          key: "getExculParticipants",
          value: function getExculParticipants(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/exculs/classes/participants"), params);
          } // MANAGEMENT

        }, {
          key: "getTotalStudents",
          value: function getTotalStudents(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/managements/total-students"), params, true, real);
          }
        }, {
          key: "exportTotalStudents",
          value: function exportTotalStudents(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/managements/total-students/excel"), params, true, false, {
              responseType: 'blob'
            });
          }
        }, {
          key: "getStudentInternships",
          value: function getStudentInternships(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/managements/student-internship-report"), params, true, real);
          }
        }, {
          key: "exportStudentInternships",
          value: function exportStudentInternships(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/managements/student-internship-report/excel"), params, true, false, {
              responseType: 'blob'
            });
          }
        }, {
          key: "getStudentAchievement",
          value: function getStudentAchievement(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/managements/student-achievement-report"), params, true, real);
          }
        }, {
          key: "exportStudentAchievement",
          value: function exportStudentAchievement(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/managements/student-achievement-report/excel"), params, true, false, {
              responseType: 'blob'
            });
          }
        }, {
          key: "getUsernameStudentAndParent",
          value: function getUsernameStudentAndParent(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/managements/list-of-username"), params, true, real);
          }
        }, {
          key: "exportUsernameStudentAndParent",
          value: function exportUsernameStudentAndParent(params) {
            var real = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/managements/list-of-username/excel"), params, true, false, {
              responseType: 'blob'
            });
          } // SCORING

        }, {
          key: "scoringTeacherCommentStudents",
          value: function scoringTeacherCommentStudents(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/scorings/classes/teacher-comments/students"), params);
          }
        }, {
          key: "teacherCommentSubjects",
          value: function teacherCommentSubjects(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/scorings/subjects/teacher-comments"), params);
          }
        }, {
          key: "getSpecialSubjectStudents",
          value: function getSpecialSubjectStudents(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/scorings/special-subject-allocations/students"), params);
          } // STUDENT

        }, {
          key: "subjectFilteredStudent",
          value: function subjectFilteredStudent(params) {
            return this.apiService.get(this.service, "".concat(this.basePathAPI, "/students/subjects/students"), params);
          }
        }]);
      }();

      _AcademicService.ɵfac = function AcademicService_Factory(t) {
        return new (t || _AcademicService)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_5__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_1__.LocalStorageService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_api_service__WEBPACK_IMPORTED_MODULE_2__.ApiService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_master_data_cache_service__WEBPACK_IMPORTED_MODULE_3__.MasterDataCacheService));
      };

      _AcademicService.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineInjectable"]({
        token: _AcademicService,
        factory: _AcademicService.ɵfac,
        providedIn: 'root'
      });
      /***/
    },

    /***/
    23414:
    /*!*************************************************************************************************************************************!*\
      !*** ./src/app/@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.component.ts ***!
      \*************************************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "SchoolLevelAndLocationFilteredComponent": function SchoolLevelAndLocationFilteredComponent() {
          return (
            /* binding */
            _SchoolLevelAndLocationFilteredComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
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


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _core_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../../@core/utils/local-storage.service */
      74216);
      /* harmony import */


      var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../../@core/api/auth.service */
      20586);
      /* harmony import */


      var _core_utils_config_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../../@core/utils/config.service */
      95698);
      /* harmony import */


      var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! @ng-select/ng-select */
      21499);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);

      var _c0 = ["selectSchoolLevelAndLocationFiltered"];

      function SchoolLevelAndLocationFilteredComponent_ng_template_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](0);
        }

        if (rf & 2) {
          var item_r3 = ctx.item;

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", item_r3.school_name || "Unnamed group", " ");
        }
      }

      function SchoolLevelAndLocationFilteredComponent_ng_template_5_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](0);
        }

        if (rf & 2) {
          var item_r4 = ctx.item;

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", item_r4.school_short_name || "Unnamed value", " ");
        }
      }

      var _SchoolLevelAndLocationFilteredComponent = /*#__PURE__*/function () {
        function _SchoolLevelAndLocationFilteredComponent( // private academicService: AcademicService,
        admissionService, toastr, ref, localStorageService, authService, config) {
          _classCallCheck(this, _SchoolLevelAndLocationFilteredComponent);

          this.admissionService = admissionService;
          this.toastr = toastr;
          this.ref = ref;
          this.localStorageService = localStorageService;
          this.authService = authService;
          this.config = config;
          this.loading = false;
          this.isMultiplePeriod = false;
          this.periodIds = [];
          this.shape = 'Rectangle';
          this.isEdit = false;
          this.size = 'medium';
          this.placeholder = 'other.menu_admission.batch.add.school_location';
          this.all = false;
          this.multiple = false;
          this.groupBy = 'school_name';
          this.isDisabled = false;
          this.academicYear = null;
          this.periodId = null;
          this.angkatan = null;
          this.schoolLevelId = null;
          this.schoolLocationId = null;
          this.location = false;
          this.usingLocalStorage = true;
          this.localStorageName = 'client.select_school_level_and_location_filtered';
          this.isReadOnly = false;
          this.skipUserAccessValidation = false;
          this.schoolLevelAndLocationChanged = new _angular_core__WEBPACK_IMPORTED_MODULE_5__.EventEmitter();
          this.open = new _angular_core__WEBPACK_IMPORTED_MODULE_5__.EventEmitter();
          this.selectedItem = null;
          this.items = [];
          this.text = false;
          this.container = null;
        }

        return _createClass(_SchoolLevelAndLocationFilteredComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            if (this.location === true) {
              this.text = true;
            }

            this.getFilteredSchoolLevelAndLocations();
          }
        }, {
          key: "onChangeSelected",
          value: function onChangeSelected() {
            if (!this.selectedItem) {
              this.selectedItem = null;
              this.schoolLevelAndLocationChanged.emit(null);
              this.onClearLocalStorage();
              return;
            }

            this.schoolLevelAndLocationChanged.emit(this.selectedItem);
            this.onSaveLocalStorage();
          }
        }, {
          key: "getFilteredSchoolLevelAndLocations",
          value: function getFilteredSchoolLevelAndLocations() {
            var _this3 = this;

            if (this.isDisabled) {
              return;
            }

            this.loading = true;

            if (this.subscriber) {
              this.subscriber.unsubscribe();
            }

            this.subscriber = this.admissionService.getAdmissionFilteredSchoolLevelAndLocations({
              academic_year: this.academicYear,
              is_multiple_period: this.isMultiplePeriod,
              period_id: this.periodId,
              period_ids: this.periodIds,
              angkatan: this.angkatan,
              skip_user_access_validation: this.skipUserAccessValidation
            }).subscribe(function (res) {
              return (0, tslib__WEBPACK_IMPORTED_MODULE_6__.__awaiter)(_this3, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
                var _this4 = this;

                return _regeneratorRuntime().wrap(function _callee$(_context) {
                  while (1) switch (_context.prev = _context.next) {
                    case 0:
                      if (!res.status) {
                        _context.next = 11;
                        break;
                      }

                      if (this.skipUserAccessValidation) {
                        _context.next = 7;
                        break;
                      }

                      _context.next = 4;
                      return this.authService.filterItemsByUserAccess(res.data);

                    case 4:
                      this.items = _context.sent;
                      _context.next = 8;
                      break;

                    case 7:
                      this.items = res.data;

                    case 8:
                      if (this.schoolLevelId && this.schoolLocationId) {
                        this.selectedItem = this.items.find(function (school_location) {
                          return +school_location.school_level_id === +_this4.schoolLevelId && +school_location.school_location_id === +_this4.schoolLocationId;
                        });
                        this.onChangeSelected();
                      } else if (this.schoolLocationId) {
                        this.selectedItem = this.items.find(function (school_location) {
                          return +school_location.school_location_id === +_this4.schoolLocationId;
                        });
                        this.onChangeSelected();
                      } else {
                        this.onCheckLocalStorage();
                      }

                      _context.next = 12;
                      break;

                    case 11:
                      this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

                    case 12:
                      this.loading = false;
                      this.ref.detectChanges();

                    case 14:
                    case "end":
                      return _context.stop();
                  }
                }, _callee, this);
              }));
            }, function (err) {
              _this3.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this3.loading = false;

              _this3.ref.detectChanges();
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
            this.selectedItem = this.items.find(function (school_location) {
              return +school_location.school_level_id === +val_json.school_level_id && +school_location.school_location_id === +val_json.school_location_id;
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
          key: "onSaveLocalStorage",
          value: function onSaveLocalStorage() {
            if (!this.usingLocalStorage || !this.selectedItem) {
              return;
            }

            this.config.setConfig(this.localStorageName, JSON.stringify({
              school_level_id: +this.selectedItem.school_level_id,
              school_location_id: +this.selectedItem.school_location_id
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
            var _this5 = this;

            if (this.isDisabled) {
              return;
            }

            this.selectedItem = null;

            if (changes.academicYear || changes.periodId || changes.isMultiplePeriod || changes.schoolLocationId || changes.schoolLevelId || changes.isDisabled || changes.periodIds) {
              if (this.items.length > 0) {
                this.selectedItem = this.items.find(function (school_location) {
                  return +school_location.school_level_id === +_this5.schoolLevelId && +school_location.school_location_id === +_this5.schoolLocationId;
                });
                this.onChangeSelected();
              } else {
                this.getFilteredSchoolLevelAndLocations();
              }

              return;
            }

            this.schoolLevelAndLocationChanged.emit(null);
          }
        }, {
          key: "onOpen",
          value: function onOpen() {
            if (this.selectedItem) {
              var keys = Object.keys(this.selectedItem);
              this.open.emit(keys);
            }
          }
        }]);
      }();

      _SchoolLevelAndLocationFilteredComponent.ɵfac = function SchoolLevelAndLocationFilteredComponent_Factory(t) {
        return new (t || _SchoolLevelAndLocationFilteredComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_1__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_5__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_core_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_2__.LocalStorageService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_3__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_core_utils_config_service__WEBPACK_IMPORTED_MODULE_4__.ConfigService));
      };

      _SchoolLevelAndLocationFilteredComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({
        type: _SchoolLevelAndLocationFilteredComponent,
        selectors: [["skr-select-school-level-and-location-filtered"]],
        viewQuery: function SchoolLevelAndLocationFilteredComponent_Query(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵviewQuery"](_c0, 5);
          }

          if (rf & 2) {
            var _t;

            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵloadQuery"]()) && (ctx.selectSchoolLevelAndLocationFiltered = _t.first);
          }
        },
        inputs: {
          isMultiplePeriod: "isMultiplePeriod",
          periodIds: "periodIds",
          shape: "shape",
          isEdit: "isEdit",
          size: "size",
          placeholder: "placeholder",
          all: "all",
          multiple: "multiple",
          groupBy: "groupBy",
          isDisabled: "isDisabled",
          academicYear: "academicYear",
          periodId: "periodId",
          angkatan: "angkatan",
          schoolLevelId: "schoolLevelId",
          schoolLocationId: "schoolLocationId",
          location: "location",
          usingLocalStorage: "usingLocalStorage",
          localStorageName: "localStorageName",
          isReadOnly: "isReadOnly",
          skipUserAccessValidation: "skipUserAccessValidation"
        },
        outputs: {
          schoolLevelAndLocationChanged: "schoolLevelAndLocationChanged",
          open: "open"
        },
        features: [_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵNgOnChangesFeature"]],
        decls: 6,
        vars: 14,
        consts: [["bindLabel", "school_short_name", 3, "ngModel", "disabled", "items", "loading", "multiple", "selectableGroup", "groupBy", "placeholder", "readonly", "change", "open", "ngModelChange"], ["selectSchoolLevelAndLocationFiltered", ""], ["ng-optgroup-tmp", ""], ["ng-option-tmp", ""]],
        template: function SchoolLevelAndLocationFilteredComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "ng-select", 0, 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("change", function SchoolLevelAndLocationFilteredComponent_Template_ng_select_change_0_listener() {
              return ctx.onChangeSelected();
            })("open", function SchoolLevelAndLocationFilteredComponent_Template_ng_select_open_0_listener() {
              return ctx.onOpen();
            })("ngModelChange", function SchoolLevelAndLocationFilteredComponent_Template_ng_select_ngModelChange_0_listener($event) {
              return ctx.selectedItem = $event;
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](2, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](3, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](4, SchoolLevelAndLocationFilteredComponent_ng_template_4_Template, 1, 1, "ng-template", 2);

            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](5, SchoolLevelAndLocationFilteredComponent_ng_template_5_Template, 1, 1, "ng-template", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpropertyInterpolate2"]("placeholder", "", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](2, 10, ctx.all ? "main.all" : "main.select"), " ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](3, 12, ctx.placeholder), "");

            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngModel", ctx.selectedItem)("disabled", ctx.isDisabled || ctx.isEdit)("items", ctx.items)("loading", ctx.loading)("multiple", ctx.multiple)("selectableGroup", false)("groupBy", ctx.groupBy)("readonly", ctx.isReadOnly);
          }
        },
        directives: [_ng_select_ng_select__WEBPACK_IMPORTED_MODULE_8__.NgSelectComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgModel, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_8__["ɵg"], _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_8__["ɵf"]],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_10__.TranslatePipe],
        styles: [".ng-select.ng-select-opened[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]{background:#fff;border-color:#b3b3b3 #ccc #d9d9d9}.ng-select.ng-select-opened[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]:hover{box-shadow:none}.ng-select.ng-select-opened[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]   .ng-arrow[_ngcontent-%COMP%]{top:-2px;border-color:transparent transparent #999;border-width:0 5px 5px}.ng-select.ng-select-opened[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]   .ng-arrow[_ngcontent-%COMP%]:hover{border-color:transparent transparent #333}.ng-select.ng-select-opened.ng-select-top[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]{border-top-right-radius:0;border-top-left-radius:0}.ng-select.ng-select-opened.ng-select-right[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]{border-top-right-radius:0;border-bottom-right-radius:0}.ng-select.ng-select-opened.ng-select-bottom[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]{border-bottom-right-radius:0;border-bottom-left-radius:0}.ng-select.ng-select-opened.ng-select-left[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]{border-top-left-radius:0;border-bottom-left-radius:0}.ng-select.ng-select-focused[_ngcontent-%COMP%]:not(.ng-select-opened) > .ng-select-container[_ngcontent-%COMP%]{border-color:#007eff;box-shadow:inset 0 1px 1px rgba(0,0,0,0.075),0 0 0 3px rgba(0,126,255,0.1)}.ng-select.ng-select-disabled[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]{background-color:#f9f9f9}.ng-select[_ngcontent-%COMP%]   .ng-has-value[_ngcontent-%COMP%]   .ng-placeholder[_ngcontent-%COMP%]{display:none}.ng-select[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]{color:#333;background-color:#fff;border-radius:4px;border:1px solid #ccc;min-height:36px;align-items:center}.ng-select[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]:hover{box-shadow:0 1px 0 rgba(0,0,0,0.06)}.ng-select[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]{align-items:center;padding-left:10px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]{padding-right:10px;padding-left:0}.ng-select[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-placeholder[_ngcontent-%COMP%]{color:#999}.ng-select.ng-select-single[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]{height:36px}.ng-select.ng-select-single[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-input[_ngcontent-%COMP%]{top:5px;left:0;padding-left:10px;padding-right:50px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-single[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-input[_ngcontent-%COMP%]{padding-right:10px;padding-left:50px}.ng-select.ng-select-multiple.ng-select-disabled[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]{background-color:#f9f9f9;border:1px solid #e6e6e6}.ng-select.ng-select-multiple.ng-select-disabled[_ngcontent-%COMP%] > .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-label[_ngcontent-%COMP%]{padding:0 5px}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]{padding-top:5px;padding-left:7px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]{padding-right:7px;padding-left:0}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]{font-size:.9em;margin-bottom:5px;color:#333;background-color:#ebf5ff;border-radius:2px;margin-right:5px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]{margin-right:0;margin-left:5px}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value.ng-value-disabled[_ngcontent-%COMP%]{background-color:#f9f9f9}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value.ng-value-disabled[_ngcontent-%COMP%]   .ng-value-label[_ngcontent-%COMP%]{padding-left:5px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value.ng-value-disabled[_ngcontent-%COMP%]   .ng-value-label[_ngcontent-%COMP%]{padding-left:0;padding-right:5px}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-label[_ngcontent-%COMP%]{display:inline-block;padding:1px 5px}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-icon[_ngcontent-%COMP%]{display:inline-block;padding:1px 5px}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-icon[_ngcontent-%COMP%]:hover{background-color:#d1e8ff}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-icon.left[_ngcontent-%COMP%]{border-right:1px solid #b8dbff}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-icon.left[_ngcontent-%COMP%]{border-left:1px solid #b8dbff;border-right:none}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-icon.right[_ngcontent-%COMP%]{border-left:1px solid #b8dbff}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-value[_ngcontent-%COMP%]   .ng-value-icon.right[_ngcontent-%COMP%]{border-left:0;border-right:1px solid #b8dbff}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-input[_ngcontent-%COMP%]{padding:0 0 3px 3px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-input[_ngcontent-%COMP%]{padding:0 3px 3px 0}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-input[_ngcontent-%COMP%] > input[_ngcontent-%COMP%]{color:#000}.ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-placeholder[_ngcontent-%COMP%]{top:5px;padding-bottom:5px;padding-left:3px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select.ng-select-multiple[_ngcontent-%COMP%]   .ng-select-container[_ngcontent-%COMP%]   .ng-value-container[_ngcontent-%COMP%]   .ng-placeholder[_ngcontent-%COMP%]{padding-right:3px;padding-left:0}.ng-select[_ngcontent-%COMP%]   .ng-clear-wrapper[_ngcontent-%COMP%]{color:#999}.ng-select[_ngcontent-%COMP%]   .ng-clear-wrapper[_ngcontent-%COMP%]:hover   .ng-clear[_ngcontent-%COMP%]{color:#D0021B}.ng-select[_ngcontent-%COMP%]   .ng-spinner-zone[_ngcontent-%COMP%]{padding:5px 5px 0 0}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select[_ngcontent-%COMP%]   .ng-spinner-zone[_ngcontent-%COMP%]{padding:5px 0 0 5px}.ng-select[_ngcontent-%COMP%]   .ng-arrow-wrapper[_ngcontent-%COMP%]{width:25px;padding-right:5px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-select[_ngcontent-%COMP%]   .ng-arrow-wrapper[_ngcontent-%COMP%]{padding-left:5px;padding-right:0}.ng-select[_ngcontent-%COMP%]   .ng-arrow-wrapper[_ngcontent-%COMP%]:hover   .ng-arrow[_ngcontent-%COMP%]{border-top-color:#666}.ng-select[_ngcontent-%COMP%]   .ng-arrow-wrapper[_ngcontent-%COMP%]   .ng-arrow[_ngcontent-%COMP%]{border-color:#999 transparent transparent;border-style:solid;border-width:5px 5px 2.5px}.ng-dropdown-panel[_ngcontent-%COMP%]{background-color:#fff;border:1px solid #ccc;box-shadow:0 1px 0 rgba(0,0,0,0.06);left:0}.ng-dropdown-panel.ng-select-top[_ngcontent-%COMP%]{bottom:100%;border-top-right-radius:4px;border-top-left-radius:4px;border-bottom-color:#e6e6e6;margin-bottom:-1px}.ng-dropdown-panel.ng-select-top[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]:first-child{border-top-right-radius:4px;border-top-left-radius:4px}.ng-dropdown-panel.ng-select-right[_ngcontent-%COMP%]{left:100%;top:0;border-top-right-radius:4px;border-bottom-right-radius:4px;border-bottom-left-radius:4px;border-bottom-color:#e6e6e6;margin-bottom:-1px}.ng-dropdown-panel.ng-select-right[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]:first-child{border-top-right-radius:4px}.ng-dropdown-panel.ng-select-bottom[_ngcontent-%COMP%]{top:100%;border-bottom-right-radius:4px;border-bottom-left-radius:4px;border-top-color:#e6e6e6;margin-top:-1px}.ng-dropdown-panel.ng-select-bottom[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]:last-child{border-bottom-right-radius:4px;border-bottom-left-radius:4px}.ng-dropdown-panel.ng-select-left[_ngcontent-%COMP%]{left:-100%;top:0;border-top-left-radius:4px;border-bottom-right-radius:4px;border-bottom-left-radius:4px;border-bottom-color:#e6e6e6;margin-bottom:-1px}.ng-dropdown-panel.ng-select-left[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]:first-child{border-top-left-radius:4px}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-header[_ngcontent-%COMP%]{border-bottom:1px solid #ccc;padding:5px 7px}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-footer[_ngcontent-%COMP%]{border-top:1px solid #ccc;padding:5px 7px}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-optgroup[_ngcontent-%COMP%]{user-select:none;padding:8px 10px;font-weight:500;color:rgba(0,0,0,0.54);cursor:pointer}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-optgroup.ng-option-disabled[_ngcontent-%COMP%]{cursor:default}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-optgroup.ng-option-marked[_ngcontent-%COMP%]{background-color:#f5faff}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-optgroup.ng-option-selected[_ngcontent-%COMP%], .ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-optgroup.ng-option-selected.ng-option-marked[_ngcontent-%COMP%]{background-color:#ebf5ff;font-weight:600}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]{background-color:#fff;color:rgba(0,0,0,0.87);padding:8px 10px}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-selected[_ngcontent-%COMP%], .ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-selected.ng-option-marked[_ngcontent-%COMP%]{color:#333;background-color:#ebf5ff}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-selected[_ngcontent-%COMP%]   .ng-option-label[_ngcontent-%COMP%], .ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-selected.ng-option-marked[_ngcontent-%COMP%]   .ng-option-label[_ngcontent-%COMP%]{font-weight:600}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-marked[_ngcontent-%COMP%]{background-color:#f5faff;color:#333}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-disabled[_ngcontent-%COMP%]{color:#ccc}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-child[_ngcontent-%COMP%]{padding-left:22px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option.ng-option-child[_ngcontent-%COMP%]{padding-right:22px;padding-left:0}.ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]   .ng-tag-label[_ngcontent-%COMP%]{font-size:80%;font-weight:400;padding-right:5px}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-dropdown-panel[_ngcontent-%COMP%]   .ng-dropdown-panel-items[_ngcontent-%COMP%]   .ng-option[_ngcontent-%COMP%]   .ng-tag-label[_ngcontent-%COMP%]{padding-left:5px;padding-right:0}[dir=\"rtl\"][_ngcontent-%COMP%]   .ng-dropdown-panel[_ngcontent-%COMP%]{direction:rtl;text-align:right}  .ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    74338:
    /*!**********************************************************************************************************************************!*\
      !*** ./src/app/@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module.ts ***!
      \**********************************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "SchoolLevelAndLocationFilteredModule": function SchoolLevelAndLocationFilteredModule() {
          return (
            /* binding */
            _SchoolLevelAndLocationFilteredModule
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


      var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./school-level-and-location-filtered.component */
      23414);
      /* harmony import */


      var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @ng-select/ng-select */
      21499);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var _SchoolLevelAndLocationFilteredModule = /*#__PURE__*/_createClass(function _SchoolLevelAndLocationFilteredModule() {
        _classCallCheck(this, _SchoolLevelAndLocationFilteredModule);
      });

      _SchoolLevelAndLocationFilteredModule.ɵfac = function SchoolLevelAndLocationFilteredModule_Factory(t) {
        return new (t || _SchoolLevelAndLocationFilteredModule)();
      };

      _SchoolLevelAndLocationFilteredModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({
        type: _SchoolLevelAndLocationFilteredModule
      });
      _SchoolLevelAndLocationFilteredModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({
        imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbSelectModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbLayoutModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbCardModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbSpinnerModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormsModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_6__.NgSelectModule]]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](_SchoolLevelAndLocationFilteredModule, {
          declarations: [_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_0__.SchoolLevelAndLocationFilteredComponent],
          imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbSelectModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbLayoutModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbCardModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbSpinnerModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormsModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_6__.NgSelectModule],
          exports: [_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_0__.SchoolLevelAndLocationFilteredComponent]
        });
      })();
      /***/

    }
  }]);
})();