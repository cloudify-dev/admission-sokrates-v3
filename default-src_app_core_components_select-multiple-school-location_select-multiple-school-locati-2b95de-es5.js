(function () {
  function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }

  function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }

  function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }

  function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }

  function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }

  function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }

  function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == typeof h && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(typeof e + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }

  function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }

  function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }

  function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }

  function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }

  function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }

  (self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["default-src_app_core_components_select-multiple-school-location_select-multiple-school-locati-2b95de"], {
    /***/
    47911:
    /*!***************************************************************************************************************!*\
      !*** ./src/app/@core/components/select-multiple-school-location/select-multiple-school-location.component.ts ***!
      \***************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "SelectMultipleSchoolLocationComponent": function SelectMultipleSchoolLocationComponent() {
          return (
            /* binding */
            _SelectMultipleSchoolLocationComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! tslib */
      65353);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../data/code */
      93605);
      /* harmony import */


      var _api_admission_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../api/admission.service */
      78891);
      /* harmony import */


      var _api_auth_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../api/auth.service */
      20586);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! @ng-select/ng-select */
      21499);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! @angular/forms */
      93324);

      function SelectMultipleSchoolLocationComponent_div_0_li_7_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "li");

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var location_r3 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](location_r3.school_location_name);
        }
      }

      function SelectMultipleSchoolLocationComponent_div_0_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "label", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "div", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](5, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "ul");

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](7, SelectMultipleSchoolLocationComponent_div_0_li_7_Template, 2, 1, "li", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](8, "small", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](10, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](3, 5, "other.menu_admission.school_location_setup.in_use"), " (", ctx_r0.lockedSchoolLocations.length, ") ");

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](5, 7, "other.menu_admission.school_location_setup.in_use"));

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx_r0.lockedSchoolLocations);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](10, 9, "other.menu_admission.school_location_setup.locked_help"));
        }
      }

      function SelectMultipleSchoolLocationComponent_label_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "label", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](2, 1, "other.menu_admission.school_location_setup.additional"), "\n");
        }
      }

      var _SelectMultipleSchoolLocationComponent = /*#__PURE__*/function () {
        function _SelectMultipleSchoolLocationComponent(admissionService, authService, toastr, ref, translate) {
          _classCallCheck(this, _SelectMultipleSchoolLocationComponent);

          this.admissionService = admissionService;
          this.authService = authService;
          this.toastr = toastr;
          this.ref = ref;
          this.translate = translate;
          this.allOptionId = -1;
          this.isDisabled = false;
          this.placeholder = 'Select School Location';
          this.groupBy = 'school_name';
          this.selectedSchoolLocationIds = [];
          this.lockedSchoolLocations = [];
          this.schoolLocationChanged = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
          this.selectedSchoolLocationIdsChange = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
          this.loading = false;
          this.items = [];
          this.selectableItems = [];
          this.availableItems = [];
          this.allSelectedItems = [];
          this.selectedValues = [];
          this.subscription = null;
        }

        return _createClass(_SelectMultipleSchoolLocationComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.selectedValues = this.normalizeIds(this.selectedSchoolLocationIds);
            this.getSchoolLocations();
          }
        }, {
          key: "ngOnChanges",
          value: function ngOnChanges(changes) {
            if (changes.lockedSchoolLocations) {
              this.updateSelectableItems();
            }

            if (changes.selectedSchoolLocationIds || changes.lockedSchoolLocations) {
              this.syncSelectedValues();
            }
          }
        }, {
          key: "ngOnDestroy",
          value: function ngOnDestroy() {
            if (this.subscription) {
              this.subscription.unsubscribe();
            }
          }
        }, {
          key: "getSchoolLocations",
          value: function getSchoolLocations() {
            var _this = this;

            if (this.subscription) {
              this.subscription.unsubscribe();
            }

            this.loading = true;
            this.subscription = this.admissionService.getAdmissionFilteredSchoolLevelAndLocations({
              academic_year: null,
              is_multiple_period: false,
              period_id: null,
              period_ids: [],
              angkatan: null,
              skip_user_access_validation: false
            }).subscribe(function (res) {
              return (0, tslib__WEBPACK_IMPORTED_MODULE_4__.__awaiter)(_this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
                var rows;
                return _regeneratorRuntime().wrap(function _callee$(_context) {
                  while (1) switch (_context.prev = _context.next) {
                    case 0:
                      if (!res.status) {
                        _context.next = 7;
                        break;
                      }

                      _context.next = 3;
                      return this.authService.filterItemsByUserAccess(res.data || []);

                    case 3:
                      rows = _context.sent;
                      this.setSchoolLocations(rows);
                      _context.next = 8;
                      break;

                    case 7:
                      this.toastr.danger(res.message, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

                    case 8:
                      this.loading = false;
                      this.ref.detectChanges();

                    case 10:
                    case "end":
                      return _context.stop();
                  }
                }, _callee, this);
              }));
            }, function () {
              _this.toastr.danger(_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this.loading = false;

              _this.ref.detectChanges();
            });
          }
        }, {
          key: "setSchoolLocations",
          value: function setSchoolLocations(rows) {
            var uniqueLocations = {};
            rows.forEach(function (row) {
              var id = +row.school_location_id;

              if (!id || uniqueLocations[id]) {
                return;
              }

              uniqueLocations[id] = {
                school_location_id: id,
                school_location_name: row.school_location_name || row.school_short_name || row.school_name || '-',
                school_name: row.school_name || '-'
              };
            });
            this.items = [{
              school_location_id: this.allOptionId,
              school_location_name: this.translate.instant('main.all'),
              school_name: this.translate.instant('main.all')
            }].concat(_toConsumableArray(Object.keys(uniqueLocations).map(function (id) {
              return uniqueLocations[id];
            }).sort(function (a, b) {
              return a.school_location_name.localeCompare(b.school_location_name);
            })));
            this.updateSelectableItems();
            this.syncSelectedValues();
          }
        }, {
          key: "onChangeSchoolLocation",
          value: function onChangeSchoolLocation(values) {
            var _this2 = this;

            var normalizedValues = this.normalizeIds(values);
            var selectedAll = normalizedValues.includes(this.allOptionId);
            var previouslySelectedAll = this.selectedValues.includes(this.allOptionId);
            var selectedIds;

            if (selectedAll && !previouslySelectedAll) {
              this.selectedValues = [this.allOptionId];
              selectedIds = this.getAllSchoolLocationIds();
            } else {
              selectedIds = normalizedValues.filter(function (id) {
                return id !== _this2.allOptionId;
              });
              this.selectedValues = selectedIds;
            }

            var combinedIds = Array.from(new Set([].concat(_toConsumableArray(this.lockedSchoolLocationIds), _toConsumableArray(selectedIds))));
            this.selectedSchoolLocationIds = combinedIds;
            this.updateDropdownItems();
            this.selectedSchoolLocationIdsChange.emit([].concat(combinedIds));
            this.schoolLocationChanged.emit([].concat(combinedIds));
            this.ref.markForCheck();
          }
        }, {
          key: "syncSelectedValues",
          value: function syncSelectedValues() {
            var _this3 = this;

            var selectedIds = this.normalizeIds(this.selectedSchoolLocationIds).filter(function (id) {
              return !_this3.lockedSchoolLocationIds.includes(id);
            });
            var allIds = this.getAllSchoolLocationIds();
            this.selectedValues = allIds.length > 0 && allIds.every(function (id) {
              return selectedIds.includes(id);
            }) ? [this.allOptionId] : selectedIds;
            this.updateDropdownItems();
            this.ref.markForCheck();
          }
        }, {
          key: "getAllSchoolLocationIds",
          value: function getAllSchoolLocationIds() {
            return this.availableItems.map(function (item) {
              return +item.school_location_id;
            }).filter(function (id) {
              return id > 0;
            });
          }
        }, {
          key: "lockedSchoolLocationIds",
          get: function get() {
            return this.normalizeIds((this.lockedSchoolLocations || []).map(function (location) {
              return location.school_location_id;
            }));
          }
        }, {
          key: "updateSelectableItems",
          value: function updateSelectableItems() {
            var _this4 = this;

            var lockedIds = this.lockedSchoolLocationIds;
            var available = this.items.filter(function (item) {
              return item.school_location_id > 0 && !lockedIds.includes(item.school_location_id);
            });
            this.availableItems = available.length ? [this.items.find(function (item) {
              return item.school_location_id === _this4.allOptionId;
            })].concat(_toConsumableArray(available)).filter(Boolean) : [];
            this.allSelectedItems = this.availableItems.filter(function (item) {
              return item.school_location_id === _this4.allOptionId;
            });
            this.updateDropdownItems();
          }
        }, {
          key: "updateDropdownItems",
          value: function updateDropdownItems() {
            // Keep All available for rendering its chip; hideSelected hides it in the dropdown.
            // Store the full available list separately so the payload still includes every ID.
            this.selectableItems = this.selectedValues.includes(this.allOptionId) ? this.allSelectedItems : this.availableItems;
          }
        }, {
          key: "normalizeIds",
          value: function normalizeIds(values) {
            var ids = Array.isArray(values) ? values : [];
            return Array.from(new Set(ids.map(Number).filter(function (id) {
              return Number.isInteger(id);
            })));
          }
        }]);
      }();

      _SelectMultipleSchoolLocationComponent.ɵfac = function SelectMultipleSchoolLocationComponent_Factory(t) {
        return new (t || _SelectMultipleSchoolLocationComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_api_admission_service__WEBPACK_IMPORTED_MODULE_1__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_api_auth_service__WEBPACK_IMPORTED_MODULE_2__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_3__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_6__.TranslateService));
      };

      _SelectMultipleSchoolLocationComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
        type: _SelectMultipleSchoolLocationComponent,
        selectors: [["skr-select-multiple-school-location"]],
        inputs: {
          isDisabled: "isDisabled",
          placeholder: "placeholder",
          groupBy: "groupBy",
          selectedSchoolLocationIds: "selectedSchoolLocationIds",
          lockedSchoolLocations: "lockedSchoolLocations"
        },
        outputs: {
          schoolLocationChanged: "schoolLocationChanged",
          selectedSchoolLocationIdsChange: "selectedSchoolLocationIdsChange"
        },
        features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵNgOnChangesFeature"]],
        decls: 4,
        vars: 15,
        consts: [["class", "mb-3", 4, "ngIf"], ["class", "label", 4, "ngIf"], ["bindLabel", "school_location_name", "bindValue", "school_location_id", 1, "school-location-multi-select", 3, "ngModel", "disabled", "groupBy", "items", "loading", "multiple", "hideSelected", "notFoundText", "closeOnSelect", "clearable", "placeholder", "ngModelChange"], [1, "mb-3"], [1, "label"], ["tabindex", "0", "role", "region", 1, "locked-school-locations"], [4, "ngFor", "ngForOf"], [1, "d-block", "mt-2"]],
        template: function SelectMultipleSchoolLocationComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](0, SelectMultipleSchoolLocationComponent_div_0_Template, 11, 11, "div", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](1, SelectMultipleSchoolLocationComponent_label_1_Template, 3, 3, "label", 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](2, "ng-select", 2);

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ngModelChange", function SelectMultipleSchoolLocationComponent_Template_ng_select_ngModelChange_2_listener($event) {
              return ctx.onChangeSchoolLocation($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](3, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.lockedSchoolLocations.length);

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.lockedSchoolLocations.length);

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngModel", ctx.selectedValues)("disabled", ctx.isDisabled)("groupBy", ctx.groupBy)("items", ctx.selectableItems)("loading", ctx.loading)("multiple", true)("hideSelected", ctx.selectableItems.length > 0)("notFoundText", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](3, 13, !ctx.selectableItems.length || ctx.selectedValues.includes(ctx.allOptionId) ? "other.menu_admission.school_location_setup.no_available_locations" : "main.data_not_found"))("closeOnSelect", false)("clearable", true)("placeholder", ctx.placeholder);
          }
        },
        directives: [_angular_common__WEBPACK_IMPORTED_MODULE_7__.NgIf, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_8__.NgSelectComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgModel, _angular_common__WEBPACK_IMPORTED_MODULE_7__.NgForOf],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_6__.TranslatePipe],
        styles: [".ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}\n\n[_nghost-%COMP%]     .school-location-multi-select.ng-select-multiple .ng-select-container {\n  max-height: 7.5rem;\n  overflow: hidden;\n}\n\n[_nghost-%COMP%]     .school-location-multi-select.ng-select-multiple .ng-value-container {\n  max-height: 7.25rem;\n  overflow-y: auto;\n  align-content: flex-start;\n}\n\n[_nghost-%COMP%]   .locked-school-locations[_ngcontent-%COMP%] {\n  max-height: 12rem;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  border: 1px solid #e4e9f2;\n  border-radius: 0.25rem;\n}\n\n[_nghost-%COMP%]   .locked-school-locations[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n\n[_nghost-%COMP%]   .locked-school-locations[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  padding: 0.5rem 0.75rem;\n  overflow-wrap: anywhere;\n}\n\n[_nghost-%COMP%]   .locked-school-locations[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]    + li[_ngcontent-%COMP%] {\n  border-top: 1px solid #e4e9f2;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    96274:
    /*!************************************************************************************************************!*\
      !*** ./src/app/@core/components/select-multiple-school-location/select-multiple-school-location.module.ts ***!
      \************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "SelectMultipleSchoolLocationModule": function SelectMultipleSchoolLocationModule() {
          return (
            /* binding */
            _SelectMultipleSchoolLocationModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @ng-select/ng-select */
      21499);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _select_multiple_school_location_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./select-multiple-school-location.component */
      47911);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var _SelectMultipleSchoolLocationModule = /*#__PURE__*/_createClass(function _SelectMultipleSchoolLocationModule() {
        _classCallCheck(this, _SelectMultipleSchoolLocationModule);
      });

      _SelectMultipleSchoolLocationModule.ɵfac = function SelectMultipleSchoolLocationModule_Factory(t) {
        return new (t || _SelectMultipleSchoolLocationModule)();
      };

      _SelectMultipleSchoolLocationModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({
        type: _SelectMultipleSchoolLocationModule
      });
      _SelectMultipleSchoolLocationModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({
        imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_3__.NgSelectModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormsModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule]]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](_SelectMultipleSchoolLocationModule, {
          declarations: [_select_multiple_school_location_component__WEBPACK_IMPORTED_MODULE_0__.SelectMultipleSchoolLocationComponent],
          imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_3__.NgSelectModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormsModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule],
          exports: [_select_multiple_school_location_component__WEBPACK_IMPORTED_MODULE_0__.SelectMultipleSchoolLocationComponent]
        });
      })();
      /***/

    }
  }]);
})();