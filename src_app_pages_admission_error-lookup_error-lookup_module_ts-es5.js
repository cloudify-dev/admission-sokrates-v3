(function () {
  function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }

  function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }

  function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }

  function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }

  function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }

  (self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["src_app_pages_admission_error-lookup_error-lookup_module_ts"], {
    /***/
    58828:
    /*!*****************************************************************************!*\
      !*** ./src/app/pages/admission/error-lookup/error-lookup-routing.module.ts ***!
      \*****************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "ErrorLookupRoutingModule": function ErrorLookupRoutingModule() {
          return (
            /* binding */
            _ErrorLookupRoutingModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _error_lookup_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./error-lookup.component */
      19393);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var routes = [{
        path: '',
        component: _error_lookup_component__WEBPACK_IMPORTED_MODULE_0__.ErrorLookupComponent,
        data: {
          breadcrumb: {
            label: 'menu.admission.error_lookup',
            info: 'alert-triangle-outline'
          }
        }
      }];

      var _ErrorLookupRoutingModule = /*#__PURE__*/_createClass(function _ErrorLookupRoutingModule() {
        _classCallCheck(this, _ErrorLookupRoutingModule);
      });

      _ErrorLookupRoutingModule.ɵfac = function ErrorLookupRoutingModule_Factory(t) {
        return new (t || _ErrorLookupRoutingModule)();
      };

      _ErrorLookupRoutingModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({
        type: _ErrorLookupRoutingModule
      });
      _ErrorLookupRoutingModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({
        imports: [[_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forChild(routes)], _angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](_ErrorLookupRoutingModule, {
          imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule],
          exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule]
        });
      })();
      /***/

    },

    /***/
    19393:
    /*!************************************************************************!*\
      !*** ./src/app/pages/admission/error-lookup/error-lookup.component.ts ***!
      \************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "ErrorLookupComponent": function ErrorLookupComponent() {
          return (
            /* binding */
            _ErrorLookupComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _core_api_general_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../@core/api/general.service */
      5498);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/common */
      16274);

      function ErrorLookupComponent_nb_alert_11_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "nb-alert", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, " No microservice error was found for the provided UUID. ");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        }
      }

      function ErrorLookupComponent_nb_alert_12_div_23_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, "Code");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r3.errorDetail.error_code);
        }
      }

      function ErrorLookupComponent_nb_alert_12_pre_37_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "pre");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r4.formatTrace(ctx_r4.errorDetail.error_trace));
        }
      }

      function ErrorLookupComponent_nb_alert_12_div_38_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "h6");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, "Technical Details");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "pre");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r5.formatTechnicalDetails());
        }
      }

      function ErrorLookupComponent_nb_alert_12_Template(rf, ctx) {
        if (rf & 1) {
          var _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "nb-alert", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "h6");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, "Error Details");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5, "Application");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](8, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](9, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](10, "Service");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](11, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](12);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](13, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](14, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](15, "UUID");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](16, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](17);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](18, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](19, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](20, "Message");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](21, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](22);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](23, ErrorLookupComponent_nb_alert_12_div_23_Template, 5, 1, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](24, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](25, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](26, "Timestamp");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](27, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](28);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](29, "date");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](30, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](31, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](32, "User ID");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](33, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](34);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](35, "button", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function ErrorLookupComponent_nb_alert_12_Template_button_click_35_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r7);

            var ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();

            return ctx_r6.toggleStackTrace();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](36);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](37, ErrorLookupComponent_nb_alert_12_pre_37_Template, 2, 1, "pre", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](38, ErrorLookupComponent_nb_alert_12_div_38_Template, 5, 1, "div", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r2.errorDetail.application);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r2.errorDetail.service);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r2.errorDetail.error_uuid);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r2.errorDetail.error_message);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r2.errorDetail.error_code);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind2"](29, 10, ctx_r2.errorDetail.timestamp, "medium"));

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r2.errorDetail.user_id);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", ctx_r2.showStackTrace ? "Hide Stack Trace" : "Show Stack Trace", " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r2.showStackTrace);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r2.showStackTrace && (ctx_r2.errorDetail.error_context || ctx_r2.errorDetail.error_query));
        }
      }

      var _ErrorLookupComponent = /*#__PURE__*/function () {
        function _ErrorLookupComponent(generalService, ref) {
          _classCallCheck(this, _ErrorLookupComponent);

          this.generalService = generalService;
          this.ref = ref;
          this.errorUuid = '';
          this.errorDetail = null;
          this.errorNotFound = false;
          this.loading = false;
          this.showStackTrace = false;
        }

        return _createClass(_ErrorLookupComponent, [{
          key: "onSearch",
          value: function onSearch() {
            var _this = this;

            var errorUuid = this.errorUuid.trim();

            if (!errorUuid) {
              this.resetResult(true);
              return;
            }

            this.loading = true;
            this.resetResult(false);
            this.generalService.getAdmissionErrorDetail(errorUuid).subscribe(function (response) {
              _this.loading = false;

              if (response.status) {
                _this.errorDetail = response.data;
              } else {
                _this.errorNotFound = true;
              }

              _this.ref.detectChanges();
            }, function () {
              _this.loading = false;
              _this.errorNotFound = true;

              _this.ref.detectChanges();
            });
          }
        }, {
          key: "toggleStackTrace",
          value: function toggleStackTrace() {
            this.showStackTrace = !this.showStackTrace;
          }
        }, {
          key: "formatTrace",
          value: function formatTrace(trace) {
            if (!trace) {
              return 'No stack trace is available.';
            }

            return typeof trace === 'string' ? trace : JSON.stringify(trace, null, 2);
          }
        }, {
          key: "formatTechnicalDetails",
          value: function formatTechnicalDetails() {
            var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q;

            return JSON.stringify({
              code: (_a = this.errorDetail) === null || _a === void 0 ? void 0 : _a.error_code,
              operation: (_b = this.errorDetail) === null || _b === void 0 ? void 0 : _b.error_context,
              query: (_c = this.errorDetail) === null || _c === void 0 ? void 0 : _c.error_query,
              detail: (_e = (_d = this.errorDetail) === null || _d === void 0 ? void 0 : _d.error_detail) === null || _e === void 0 ? void 0 : _e.detail,
              hint: (_g = (_f = this.errorDetail) === null || _f === void 0 ? void 0 : _f.error_detail) === null || _g === void 0 ? void 0 : _g.hint,
              position: (_j = (_h = this.errorDetail) === null || _h === void 0 ? void 0 : _h.error_detail) === null || _j === void 0 ? void 0 : _j.position,
              table: (_l = (_k = this.errorDetail) === null || _k === void 0 ? void 0 : _k.error_detail) === null || _l === void 0 ? void 0 : _l.table,
              column: (_o = (_m = this.errorDetail) === null || _m === void 0 ? void 0 : _m.error_detail) === null || _o === void 0 ? void 0 : _o.column,
              constraint: (_q = (_p = this.errorDetail) === null || _p === void 0 ? void 0 : _p.error_detail) === null || _q === void 0 ? void 0 : _q.constraint
            }, null, 2);
          }
        }, {
          key: "resetResult",
          value: function resetResult(notFound) {
            this.errorDetail = null;
            this.errorNotFound = notFound;
            this.showStackTrace = false;
          }
        }]);
      }();

      _ErrorLookupComponent.ɵfac = function ErrorLookupComponent_Factory(t) {
        return new (t || _ErrorLookupComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_core_api_general_service__WEBPACK_IMPORTED_MODULE_0__.GeneralService), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.ChangeDetectorRef));
      };

      _ErrorLookupComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
        type: _ErrorLookupComponent,
        selectors: [["skr-error-lookup"]],
        decls: 13,
        vars: 5,
        consts: [["nbSpinnerStatus", "primary", 3, "nbSpinner"], ["autocomplete", "off", 3, "ngSubmit"], ["lookupForm", "ngForm"], ["for", "errorUuid"], ["nbInput", "", "fullWidth", "", "id", "errorUuid", "name", "errorUuid", "type", "text", "required", "", "placeholder", "Paste or type the error UUID here", 3, "ngModel", "ngModelChange"], ["nbButton", "", "status", "primary", "type", "submit", 3, "disabled"], ["status", "danger", 4, "ngIf"], ["status", "success", 4, "ngIf"], ["status", "danger"], ["status", "success"], [1, "detail-row"], ["class", "detail-row", 4, "ngIf"], ["nbButton", "", "ghost", "", "status", "primary", "type", "button", 3, "click"], [4, "ngIf"]],
        template: function ErrorLookupComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "nb-card", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "nb-card-header");

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, "Error Lookup");

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "nb-card-body");

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "form", 1, 2);

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("ngSubmit", function ErrorLookupComponent_Template_form_ngSubmit_4_listener() {
              return ctx.onSearch();
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "label", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](7, "Error UUID");

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](8, "input", 4);

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("ngModelChange", function ErrorLookupComponent_Template_input_ngModelChange_8_listener($event) {
              return ctx.errorUuid = $event;
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](9, "button", 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](10, "Search");

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](11, ErrorLookupComponent_nb_alert_11_Template, 2, 0, "nb-alert", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](12, ErrorLookupComponent_nb_alert_12_Template, 39, 13, "nb-alert", 7);

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          }

          if (rf & 2) {
            var _r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵreference"](5);

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("nbSpinner", ctx.loading);

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](8);

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngModel", ctx.errorUuid);

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", _r0.invalid || ctx.loading);

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.errorNotFound);

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.errorDetail);
          }
        },
        directives: [_nebular_theme__WEBPACK_IMPORTED_MODULE_2__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_2__.NbSpinnerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_2__.NbCardHeaderComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_2__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_3__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgForm, _nebular_theme__WEBPACK_IMPORTED_MODULE_2__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.RequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgModel, _nebular_theme__WEBPACK_IMPORTED_MODULE_2__.NbButtonComponent, _angular_common__WEBPACK_IMPORTED_MODULE_4__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_2__.NbAlertComponent],
        pipes: [_angular_common__WEBPACK_IMPORTED_MODULE_4__.DatePipe],
        styles: ["form[_ngcontent-%COMP%] {\n  margin-bottom: 1.5rem;\n}\n\nlabel[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 0.5rem;\n  font-weight: 600;\n}\n\nform[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  margin-top: 1rem;\n}\n\n.detail-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 9rem minmax(0, 1fr);\n  grid-gap: 1rem;\n  gap: 1rem;\n  margin-bottom: 0.75rem;\n}\n\n.detail-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  overflow-wrap: anywhere;\n}\n\npre[_ngcontent-%COMP%] {\n  max-height: 32rem;\n  margin-top: 1rem;\n  padding: 1rem;\n  overflow: auto;\n  color: #1f2937;\n  background: #f7f9fc;\n  border: 1px solid #edf1f7;\n  border-radius: 0.25rem;\n  white-space: pre-wrap;\n}\n\n@media (max-width: 576px) {\n  .detail-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    grid-gap: 0.25rem;\n    gap: 0.25rem;\n  }\n}"]
      });
      /***/
    },

    /***/
    28823:
    /*!*********************************************************************!*\
      !*** ./src/app/pages/admission/error-lookup/error-lookup.module.ts ***!
      \*********************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "ErrorLookupModule": function ErrorLookupModule() {
          return (
            /* binding */
            _ErrorLookupModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _admission_shared_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../admission-shared.module */
      28483);
      /* harmony import */


      var _error_lookup_routing_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ./error-lookup-routing.module */
      58828);
      /* harmony import */


      var _error_lookup_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./error-lookup.component */
      19393);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var _ErrorLookupModule = /*#__PURE__*/_createClass(function _ErrorLookupModule() {
        _classCallCheck(this, _ErrorLookupModule);
      });

      _ErrorLookupModule.ɵfac = function ErrorLookupModule_Factory(t) {
        return new (t || _ErrorLookupModule)();
      };

      _ErrorLookupModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineNgModule"]({
        type: _ErrorLookupModule
      });
      _ErrorLookupModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjector"]({
        imports: [[_admission_shared_module__WEBPACK_IMPORTED_MODULE_0__.AdmissionSharedModule, _error_lookup_routing_module__WEBPACK_IMPORTED_MODULE_1__.ErrorLookupRoutingModule]]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsetNgModuleScope"](_ErrorLookupModule, {
          declarations: [_error_lookup_component__WEBPACK_IMPORTED_MODULE_2__.ErrorLookupComponent],
          imports: [_admission_shared_module__WEBPACK_IMPORTED_MODULE_0__.AdmissionSharedModule, _error_lookup_routing_module__WEBPACK_IMPORTED_MODULE_1__.ErrorLookupRoutingModule]
        });
      })();
      /***/

    }
  }]);
})();