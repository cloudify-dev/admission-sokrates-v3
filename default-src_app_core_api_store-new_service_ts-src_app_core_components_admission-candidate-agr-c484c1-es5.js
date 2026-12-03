(function () {
  function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }

  function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }

  function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }

  function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }

  function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }

  (self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["default-src_app_core_api_store-new_service_ts-src_app_core_components_admission-candidate-agr-c484c1"], {
    /***/
    76507:
    /*!************************************************!*\
      !*** ./src/app/@core/api/store-new.service.ts ***!
      \************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "StoreNewService": function StoreNewService() {
          return (
            /* binding */
            _StoreNewService
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _api_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./api.service */
      66948);

      var _StoreNewService = /*#__PURE__*/function () {
        // pakai v2 untuk new store
        function _StoreNewService(apiService) {
          _classCallCheck(this, _StoreNewService);

          this.apiService = apiService;
          this.service = 'store-http';
        }

        return _createClass(_StoreNewService, [{
          key: "getProductCategoryList",
          value: function getProductCategoryList() {
            return this.apiService.post(this.service, "/api/v2/product-categories");
          }
        }, {
          key: "getFilteredProductList",
          value: function getFilteredProductList(params) {
            return this.apiService.post(this.service, "/api/v2/products", params);
          }
        }, {
          key: "getProductDetail",
          value: function getProductDetail(productName, params) {
            return this.apiService.post(this.service, '/api/v2/products/detail/' + productName, params);
          }
        }, {
          key: "getFilteredShowcaseList",
          value: function getFilteredShowcaseList(params) {
            return this.apiService.post(this.service, "/api/v2/showcases", params);
          }
        }, {
          key: "getFilteredProductListByShowcaseId",
          value: function getFilteredProductListByShowcaseId(params) {
            return this.apiService.post(this.service, "/api/v2/products/filtered/showcases", params);
          }
        }, {
          key: "getShowcaseDetail",
          value: function getShowcaseDetail(etalaseId) {
            return this.apiService.get(this.service, '/api/v2/showcases/detail/' + etalaseId);
          }
        }]);
      }();

      _StoreNewService.ɵfac = function StoreNewService_Factory(t) {
        return new (t || _StoreNewService)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵinject"](_api_service__WEBPACK_IMPORTED_MODULE_0__.ApiService));
      };

      _StoreNewService.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
        token: _StoreNewService,
        factory: _StoreNewService.ɵfac
      });
      /***/
    },

    /***/
    2596:
    /*!***********************************************************************************************************!*\
      !*** ./src/app/@core/components/admission-candidate-agreement/admission-candidate-agreement.component.ts ***!
      \***********************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AdmissionCandidateAgreementComponent": function AdmissionCandidateAgreementComponent() {
          return (
            /* binding */
            _AdmissionCandidateAgreementComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @ng-bootstrap/ng-bootstrap */
      72075);
      /* harmony import */


      var _api_admission_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../api/admission.service */
      78891);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @angular/common */
      16274);

      var _c0 = ["agreementModal"];

      function AdmissionCandidateAgreementComponent_ng_template_0_div_5_button_1_Template(rf, ctx) {
        if (rf & 1) {
          var _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "button", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function AdmissionCandidateAgreementComponent_ng_template_0_div_5_button_1_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r12);

            var ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](3);

            return ctx_r11.closeModal();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "span", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, "\xD7");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        }
      }

      function AdmissionCandidateAgreementComponent_ng_template_0_div_5_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](1, AdmissionCandidateAgreementComponent_ng_template_0_div_5_button_1_Template, 3, 0, "button", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", !ctx_r4.autoClose);
        }
      }

      function AdmissionCandidateAgreementComponent_ng_template_0_div_8_Template(rf, ctx) {
        if (rf & 1) {
          var _r14 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "button", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function AdmissionCandidateAgreementComponent_ng_template_0_div_8_Template_button_click_1_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r14);

            var ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);

            return ctx_r13.decisionAgreement(true);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", !ctx_r5.isSubmitEnabled)("nbSpinner", ctx_r5.loading.agreement);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](3, 3, "main.understand"), " ");
        }
      }

      function AdmissionCandidateAgreementComponent_ng_template_0_div_9_div_8_span_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](1, "nb-icon", 28);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](3, 2, "other.menu_admission.agreement.list.signed_by"), ": ");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r16.currentAgreement.signature_user_name);
        }
      }

      function AdmissionCandidateAgreementComponent_ng_template_0_div_9_div_8_span_2_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "span", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](1, "nb-icon", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", ctx_r17.formatAgreementDate(ctx_r17.currentAgreement.agree_time), " ");
        }
      }

      function AdmissionCandidateAgreementComponent_ng_template_0_div_9_div_8_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](1, AdmissionCandidateAgreementComponent_ng_template_0_div_9_div_8_span_1_Template, 6, 4, "span", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](2, AdmissionCandidateAgreementComponent_ng_template_0_div_9_div_8_span_2_Template, 3, 1, "span", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r15.currentAgreement == null ? null : ctx_r15.currentAgreement.signature_user_name);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r15.currentAgreement == null ? null : ctx_r15.currentAgreement.agree_time);
        }
      }

      function AdmissionCandidateAgreementComponent_ng_template_0_div_9_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "div", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](2, "div", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](3, "nb-icon", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "div", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](7, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](8, AdmissionCandidateAgreementComponent_ng_template_0_div_9_div_8_Template, 3, 2, "div", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](7, 2, "other.menu_admission.agreement.list.agreement_already_confirmed"));

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", (ctx_r6.currentAgreement == null ? null : ctx_r6.currentAgreement.signature_user_name) || (ctx_r6.currentAgreement == null ? null : ctx_r6.currentAgreement.agree_time));
        }
      }

      function AdmissionCandidateAgreementComponent_ng_template_0_div_10_Template(rf, ctx) {
        if (rf & 1) {
          var _r19 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function AdmissionCandidateAgreementComponent_ng_template_0_div_10_Template_div_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r19);

            var ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);

            return ctx_r18.scrollToIUnderstandButton();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](1, "nb-icon", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        }
      }

      function AdmissionCandidateAgreementComponent_ng_template_0_span_14_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "span", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate4"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](2, 4, "other.menu_admission.agreement.list.document"), " ", ctx_r8.currentAgreementNumber, " ", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](3, 6, "main.of"), " ", ctx_r8.totalAgreements, " ");
        }
      }

      function AdmissionCandidateAgreementComponent_ng_template_0_div_15_Template(rf, ctx) {
        if (rf & 1) {
          var _r21 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "button", 33);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function AdmissionCandidateAgreementComponent_ng_template_0_div_15_Template_button_click_1_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r21);

            var ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);

            return ctx_r20.goToPreviousAgreement();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](2, "nb-icon", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "button", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function AdmissionCandidateAgreementComponent_ng_template_0_div_15_Template_button_click_5_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r21);

            var ctx_r22 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);

            return ctx_r22.goToNextAgreement();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](7, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](8, "nb-icon", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", !ctx_r9.canGoPrevious);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](4, 4, "main.previous"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", !ctx_r9.canGoNext);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](7, 6, "main.next_formal"), " ");
        }
      }

      function AdmissionCandidateAgreementComponent_ng_template_0_Template(rf, ctx) {
        if (rf & 1) {
          var _r24 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "div", 2);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](2, "div", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "h5", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](5, AdmissionCandidateAgreementComponent_ng_template_0_div_5_Template, 2, 1, "div", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "div", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("scroll", function AdmissionCandidateAgreementComponent_ng_template_0_Template_div_scroll_6_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r24);

            var ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();

            return ctx_r23.scrollingAgreementModal($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](7, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](8, AdmissionCandidateAgreementComponent_ng_template_0_div_8_Template, 4, 5, "div", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](9, AdmissionCandidateAgreementComponent_ng_template_0_div_9_Template, 9, 4, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](10, AdmissionCandidateAgreementComponent_ng_template_0_div_10_Template, 2, 0, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](11, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](12, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](13, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](14, AdmissionCandidateAgreementComponent_ng_template_0_span_14_Template, 4, 8, "span", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](15, AdmissionCandidateAgreementComponent_ng_template_0_div_15_Template, 9, 8, "div", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("nbSpinner", ctx_r1.loading.agreement);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r1.currentAgreement == null ? null : ctx_r1.currentAgreement.agreement_title);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r1.forceOpen);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("innerHTML", ctx_r1.agreementContent, _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsanitizeHtml"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", !ctx_r1.isCurrentAgreementSigned);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r1.isCurrentAgreementSigned);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r1.showScrollIndicator);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r1.totalAgreements > 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r1.totalAgreements > 1);
        }
      }

      var _AdmissionCandidateAgreementComponent = /*#__PURE__*/function () {
        function _AdmissionCandidateAgreementComponent(modalService, ref, admissionService, toastr, translate) {
          _classCallCheck(this, _AdmissionCandidateAgreementComponent);

          this.modalService = modalService;
          this.ref = ref;
          this.admissionService = admissionService;
          this.toastr = toastr;
          this.translate = translate;
          this.candidateId = null;
          this.agreements = [];
          this.stepName = '';
          this.open = false;
          this.autoClose = true; // Default true untuk backward compatibility

          this.forceOpen = false; // Force open modal even if all agreements are signed (for Files tab view)

          this.close = new _angular_core__WEBPACK_IMPORTED_MODULE_1__.EventEmitter();
          this.allAgreementsConfirmed = new _angular_core__WEBPACK_IMPORTED_MODULE_1__.EventEmitter();
          this.loading = {
            agreement: false
          };
          this.isSubmitEnabled = false;
          this.agreementLoaded = false;
          this.showScrollIndicator = false;
          this.currentAgreementIndex = 0;
          this.currentAgreement = null;
          this.agreementContent = null;
          this.confirmedAgreements = new Set();
          this.ngbModalOptions = {
            backdrop: 'static',
            keyboard: false,
            size: 'xl',
            centered: true,
            scrollable: true
          };
        }

        return _createClass(_AdmissionCandidateAgreementComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {}
        }, {
          key: "ngOnChanges",
          value: function ngOnChanges(changes) {
            var _this = this;

            if (changes.open || changes.agreements) {
              if (this.open && this.agreements && this.agreements.length > 0) {
                this.currentAgreementIndex = 0;
                this.confirmedAgreements.clear(); // Delay to ensure view is ready

                setTimeout(function () {
                  _this.loadAgreementContent();
                }, 100);
              }
            }
          }
        }, {
          key: "ngAfterViewInit",
          value: function ngAfterViewInit() {
            var _this2 = this;

            // If modal should be open on init
            if (this.open && this.agreements && this.agreements.length > 0) {
              setTimeout(function () {
                _this2.loadAgreementContent();
              }, 100);
            }

            this.ref.detectChanges();
          }
        }, {
          key: "loadAgreementContent",
          value: function loadAgreementContent() {
            var _this3 = this;

            if (!this.agreementModal) {
              console.warn('Agreement modal ViewChild not ready yet');
              return;
            }

            if (this.agreements && this.agreements.length > 0) {
              // Check if all agreements are already signed
              var unsignedAgreements = this.agreements.filter(function (agreement) {
                return !agreement.is_signed;
              }); // Only close modal if all signed AND not forced to open (for Files tab view)

              if (unsignedAgreements.length === 0 && !this.forceOpen) {
                // All agreements are already signed, close modal
                this.closeModal();
                return;
              } // Set current agreement to the first one (regardless of signed status)


              this.currentAgreement = this.agreements[this.currentAgreementIndex];
              this.agreementContent = this.currentAgreement.agreement_content;
              this.isSubmitEnabled = false;
              this.agreementLoaded = true;

              if (!this.modalRef) {
                try {
                  this.modalRef = this.modalService.open(this.agreementModal, this.ngbModalOptions);
                } catch (error) {
                  console.error('Error opening modal:', error);
                  return;
                }
              } // Check if content is short enough to enable submit immediately


              setTimeout(function () {
                _this3.checkScrollState();

                _this3.setupResizeObserver();
              }, 500);
              this.ref.detectChanges();
            }
          }
        }, {
          key: "checkScrollState",
          value: function checkScrollState() {
            var _a, _b, _c, _d;

            var modalBody = (_d = (_c = (_b = (_a = this.agreementModal) === null || _a === void 0 ? void 0 : _a.elementRef) === null || _b === void 0 ? void 0 : _b.nativeElement) === null || _c === void 0 ? void 0 : _c.ownerDocument) === null || _d === void 0 ? void 0 : _d.querySelector('.modal-body');

            if (modalBody) {
              // Check if scrollable with 5px tolerance
              var isScrollable = modalBody.scrollHeight > modalBody.clientHeight + 5;
              var scrolledToBottom = Math.abs(modalBody.scrollHeight - modalBody.scrollTop - modalBody.clientHeight) <= 5;

              if (!isScrollable || scrolledToBottom) {
                // Content is short or already at bottom, enable button
                this.isSubmitEnabled = true;
                this.showScrollIndicator = false;
              } else {
                // Content is scrollable and not at bottom
                this.isSubmitEnabled = false;
                this.showScrollIndicator = true;
              }

              this.ref.detectChanges();
            }
          }
        }, {
          key: "setupResizeObserver",
          value: function setupResizeObserver() {
            var _this4 = this;

            var _a, _b, _c, _d;

            var modalBody = (_d = (_c = (_b = (_a = this.agreementModal) === null || _a === void 0 ? void 0 : _a.elementRef) === null || _b === void 0 ? void 0 : _b.nativeElement) === null || _c === void 0 ? void 0 : _c.ownerDocument) === null || _d === void 0 ? void 0 : _d.querySelector('.modal-body');

            if (modalBody && !this.resizeObserver) {
              this.resizeObserver = new ResizeObserver(function () {
                _this4.checkScrollState();
              });
              this.resizeObserver.observe(modalBody);
            }
          }
        }, {
          key: "scrollingAgreementModal",
          value: function scrollingAgreementModal(event) {
            var target = event.target; // Add tolerance of 5 pixels for scroll detection

            var scrolledToBottom = Math.abs(target.scrollHeight - target.scrollTop - target.clientHeight) <= 5;
            this.isSubmitEnabled = scrolledToBottom; // Hide scroll indicator only when reaches bottom

            if (scrolledToBottom) {
              this.showScrollIndicator = false;
            } else {
              // Show indicator if not at bottom and content is scrollable
              var isScrollable = target.scrollHeight > target.clientHeight + 5;
              this.showScrollIndicator = isScrollable;
            }

            this.ref.detectChanges();
          }
        }, {
          key: "scrollToIUnderstandButton",
          value: function scrollToIUnderstandButton() {
            var _this5 = this;

            var _a, _b, _c, _d;

            var modalBody = (_d = (_c = (_b = (_a = this.agreementModal) === null || _a === void 0 ? void 0 : _a.elementRef) === null || _b === void 0 ? void 0 : _b.nativeElement) === null || _c === void 0 ? void 0 : _c.ownerDocument) === null || _d === void 0 ? void 0 : _d.querySelector('.modal-body');

            if (modalBody) {
              // Scroll to the very bottom of modal-body
              setTimeout(function () {
                modalBody.scrollTo({
                  top: modalBody.scrollHeight,
                  behavior: 'smooth'
                }); // After scroll completes, check scroll state to update button and indicator

                setTimeout(function () {
                  _this5.checkScrollState();
                }, 500);
              }, 10);
            }
          }
        }, {
          key: "goToNextAgreement",
          value: function goToNextAgreement() {
            var _this6 = this;

            // Navigate through ALL agreements (signed and unsigned)
            if (this.currentAgreementIndex < this.agreements.length - 1) {
              this.currentAgreementIndex++;
              this.isSubmitEnabled = false;
              this.currentAgreement = this.agreements[this.currentAgreementIndex];
              this.agreementContent = this.currentAgreement.agreement_content; // Check scroll state after content loads

              setTimeout(function () {
                _this6.checkScrollState();
              }, 500);
              this.ref.detectChanges();
            }
          }
        }, {
          key: "goToPreviousAgreement",
          value: function goToPreviousAgreement() {
            var _this7 = this;

            if (this.currentAgreementIndex > 0) {
              this.currentAgreementIndex--;
              this.isSubmitEnabled = false;
              this.currentAgreement = this.agreements[this.currentAgreementIndex];
              this.agreementContent = this.currentAgreement.agreement_content; // Check scroll state after content loads

              setTimeout(function () {
                _this7.checkScrollState();
              }, 500);
              this.ref.detectChanges();
            }
          }
        }, {
          key: "decisionAgreement",
          value: function decisionAgreement(decision) {
            var _this8 = this;

            if (!decision) {
              this.closeModal();
              return;
            }

            this.loading.agreement = true;
            this.isSubmitEnabled = false;
            this.ref.detectChanges();
            this.admissionService.decisionAgreement(this.candidateId, decision, this.currentAgreement).subscribe({
              next: function next(res) {
                if (res.status) {
                  // Mark this agreement as confirmed in local state
                  _this8.confirmedAgreements.add(_this8.currentAgreement.agreement_batch_setting_id); // Update is_signed flag in the agreements array


                  var agreementIndex = _this8.agreements.findIndex(function (agreement) {
                    return agreement.agreement_batch_setting_id === _this8.currentAgreement.agreement_batch_setting_id;
                  });

                  if (agreementIndex !== -1) {
                    _this8.agreements[agreementIndex].is_signed = true; // ambil data yang barusan ditanda tangani

                    _this8.agreements[agreementIndex].signature_user_name = res.data.signature_user_name;
                    _this8.agreements[agreementIndex].agree_time = res.data.agree_time;
                  }

                  var unsignedAgreements = _this8.agreements.filter(function (agreement) {
                    return !agreement.is_signed;
                  }); // Check if this was the last agreement


                  if (unsignedAgreements.length === 0) {
                    // All agreements confirmed
                    _this8.loading.agreement = false; // Only close modal if autoClose is true

                    if (_this8.autoClose) {
                      _this8.closeModal();
                    }

                    _this8.allAgreementsConfirmed.emit(true);
                  } else {
                    // Move to next agreement (if available)
                    _this8.loading.agreement = false;

                    if (_this8.currentAgreementIndex < _this8.agreements.length - 1) {
                      _this8.goToNextAgreement();
                    } else {
                      // If at last agreement, just refresh the view
                      _this8.ref.detectChanges();
                    }
                  }
                } else {
                  _this8.loading.agreement = false;

                  _this8.toastr.danger(res.message, 'Error');
                }

                _this8.ref.detectChanges();
              },
              error: function error(err) {
                console.error(err);
                _this8.loading.agreement = false;

                _this8.toastr.danger(err.message || 'An error occurred', 'Error');

                _this8.ref.detectChanges();
              }
            });
          }
        }, {
          key: "closeModal",
          value: function closeModal() {
            // Cleanup resize observer
            if (this.resizeObserver) {
              this.resizeObserver.disconnect();
              this.resizeObserver = null;
            }

            if (this.modalRef) {
              this.modalRef.close();
              this.modalRef = null;
            }

            this.modalService.dismissAll();
            this.close.emit(true);
          }
        }, {
          key: "totalAgreements",
          get: function get() {
            // Return total of ALL agreements (signed and unsigned)
            return this.agreements.length;
          }
        }, {
          key: "currentAgreementNumber",
          get: function get() {
            return this.currentAgreementIndex + 1;
          }
        }, {
          key: "canGoNext",
          get: function get() {
            var _a, _b; // Can navigate to next if:
            // 1. Not at the last agreement, AND
            // 2. Current agreement is already signed OR has been confirmed in this session


            return this.currentAgreementIndex < this.agreements.length - 1 && (((_a = this.currentAgreement) === null || _a === void 0 ? void 0 : _a.is_signed) === true || this.confirmedAgreements.has((_b = this.currentAgreement) === null || _b === void 0 ? void 0 : _b.agreement_batch_setting_id));
          }
        }, {
          key: "canGoPrevious",
          get: function get() {
            return this.currentAgreementIndex > 0;
          }
        }, {
          key: "isLastAgreement",
          get: function get() {
            var unsignedAgreements = this.agreements.filter(function (agreement) {
              return !agreement.is_signed;
            });
            return this.currentAgreementIndex >= unsignedAgreements.length - 1;
          }
        }, {
          key: "isCurrentAgreementSigned",
          get: function get() {
            var _a;

            return ((_a = this.currentAgreement) === null || _a === void 0 ? void 0 : _a.is_signed) === true;
          }
        }, {
          key: "formatAgreementDate",
          value: function formatAgreementDate(isoDate) {
            if (!isoDate) return '';
            var date = new Date(isoDate);
            var currentLang = this.translate.currentLang || 'en';

            if (currentLang === 'id') {
              // Format Indonesia: 20 Januari 2026, 13:05
              var months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
              var day = date.getDate();
              var month = months[date.getMonth()];
              var year = date.getFullYear();
              var hours = date.getHours().toString().padStart(2, '0');
              var minutes = date.getMinutes().toString().padStart(2, '0');
              return "".concat(day, " ").concat(month, " ").concat(year, ", ").concat(hours, ":").concat(minutes);
            } else {
              // Format English: January 20, 2026, 1:05 PM
              var options = {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: 'numeric',
                minute: '2-digit',
                hour12: true
              };
              return date.toLocaleString('en-US', options);
            }
          }
        }, {
          key: "ngOnDestroy",
          value: function ngOnDestroy() {
            // Cleanup resize observer on component destroy
            if (this.resizeObserver) {
              this.resizeObserver.disconnect();
              this.resizeObserver = null;
            }
          }
        }]);
      }();

      _AdmissionCandidateAgreementComponent.ɵfac = function AdmissionCandidateAgreementComponent_Factory(t) {
        return new (t || _AdmissionCandidateAgreementComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_2__.NgbModal), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_api_admission_service__WEBPACK_IMPORTED_MODULE_0__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_4__.TranslateService));
      };

      _AdmissionCandidateAgreementComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
        type: _AdmissionCandidateAgreementComponent,
        selectors: [["skr-admission-candidate-agreement"]],
        viewQuery: function AdmissionCandidateAgreementComponent_Query(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵviewQuery"](_c0, 5);
          }

          if (rf & 2) {
            var _t;

            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵloadQuery"]()) && (ctx.agreementModal = _t.first);
          }
        },
        inputs: {
          candidateId: "candidateId",
          agreements: "agreements",
          stepName: "stepName",
          open: "open",
          autoClose: "autoClose",
          forceOpen: "forceOpen"
        },
        outputs: {
          close: "close",
          allAgreementsConfirmed: "allAgreementsConfirmed"
        },
        features: [_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵNgOnChangesFeature"]],
        decls: 2,
        vars: 0,
        consts: [["agreementModal", ""], ["nbSpinnerSize", "giant", 1, "modal-content", 3, "nbSpinner"], [1, "modal-header"], [1, "d-flex", "align-items-center"], [1, "mb-0"], [4, "ngIf"], [1, "modal-body", 3, "scroll"], [3, "innerHTML"], ["class", "d-flex justify-content-end mt-3", "id", "iUnderstandButton", 4, "ngIf"], ["class", "mt-3", "id", "iUnderstandButton", 4, "ngIf"], ["class", "scroll-indicator", 3, "click", 4, "ngIf"], [1, "modal-footer"], [1, "d-flex", "justify-content-between", "align-items-center", "w-100"], ["class", "text-muted", 4, "ngIf"], ["aria-label", "Close", "class", "close", "type", "button", 3, "click", 4, "ngIf"], ["aria-label", "Close", "type", "button", 1, "close", 3, "click"], ["aria-hidden", "true"], ["id", "iUnderstandButton", 1, "d-flex", "justify-content-end", "mt-3"], ["nbButton", "", "status", "success", 3, "disabled", "nbSpinner", "click"], ["id", "iUnderstandButton", 1, "mt-3"], [1, "alert", "alert-success", "mb-0"], [1, "d-flex", "align-items-start"], ["icon", "checkmark-circle-outline", 1, "mr-2", 2, "font-size", "1.5rem"], [1, "flex-grow-1"], ["class", "mt-2", 4, "ngIf"], [1, "mt-2"], ["class", "text-muted d-block text-xs", 4, "ngIf"], [1, "text-muted", "d-block", "text-xs"], ["icon", "person-outline", 1, "mr-1"], ["icon", "clock-outline", 1, "mr-1"], [1, "scroll-indicator", 3, "click"], ["icon", "arrow-downward-outline"], [1, "text-muted"], ["nbButton", "", "size", "small", "status", "warning", 1, "mr-2", 3, "disabled", "click"], ["icon", "arrow-back-outline"], ["nbButton", "", "size", "small", "status", "success", 3, "disabled", "click"], ["icon", "arrow-forward-outline"]],
        template: function AdmissionCandidateAgreementComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](0, AdmissionCandidateAgreementComponent_ng_template_0_Template, 16, 9, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplateRefExtractor"]);
          }
        },
        directives: [_nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbSpinnerDirective, _angular_common__WEBPACK_IMPORTED_MODULE_5__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbIconComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_4__.TranslatePipe],
        styles: [".modal-content[_ngcontent-%COMP%] {\n  position: relative;\n}\n\n.modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n\n.modal-header[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  margin: 0;\n}\n\n.modal-body[_ngcontent-%COMP%] {\n  overflow-y: auto;\n  padding-bottom: 1rem;\n}\n\n.modal-body[_ngcontent-%COMP%]   .alert[_ngcontent-%COMP%] {\n  padding: 1rem;\n  border-radius: 0.5rem;\n}\n\n.modal-body[_ngcontent-%COMP%]   .alert[_ngcontent-%COMP%]   nb-icon[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  flex-shrink: 0;\n}\n\n.modal-body[_ngcontent-%COMP%]   .alert[_ngcontent-%COMP%]   .text-xs[_ngcontent-%COMP%] {\n  line-height: 1.6;\n}\n\n.modal-body[_ngcontent-%COMP%]   .alert[_ngcontent-%COMP%]   .text-xs[_ngcontent-%COMP%]   nb-icon[_ngcontent-%COMP%] {\n  font-size: 1rem;\n}\n\n.modal-body[_ngcontent-%COMP%]   .alert-success[_ngcontent-%COMP%] {\n  background-color: #d4edda;\n  border: 1px solid #c3e6cb;\n  color: #155724;\n}\n\n.scroll-indicator[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 100px;\n  right: 30px;\n  z-index: 10;\n  background: var(--primary-color);\n  color: white;\n  width: 45px;\n  height: 45px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);\n  animation: bounce 2s infinite;\n  cursor: pointer;\n  pointer-events: auto;\n  transition: background 0.3s ease, transform 0.2s ease;\n}\n\n.scroll-indicator[_ngcontent-%COMP%]:hover {\n  background: var(--brand-600);\n  transform: scale(1.1);\n}\n\n.scroll-indicator[_ngcontent-%COMP%]:active {\n  transform: scale(0.95);\n}\n\n.scroll-indicator[_ngcontent-%COMP%]   nb-icon[_ngcontent-%COMP%] {\n  font-size: 22px;\n}\n\n@keyframes bounce {\n  0%, 20%, 50%, 80%, 100% {\n    transform: translateY(0);\n  }\n  40% {\n    transform: translateY(-10px);\n  }\n  60% {\n    transform: translateY(-5px);\n  }\n}\n\n\n\n@media (max-width: 599px) {\n  .modal-body[_ngcontent-%COMP%] {\n    max-height: 200px;\n  }\n\n  .scroll-indicator[_ngcontent-%COMP%] {\n    bottom: 80px;\n    right: 20px;\n    width: 40px;\n    height: 40px;\n  }\n  .scroll-indicator[_ngcontent-%COMP%]   nb-icon[_ngcontent-%COMP%] {\n    font-size: 20px;\n  }\n}\n\n\n\n@media (min-width: 600px) and (max-width: 1199px) {\n  .modal-body[_ngcontent-%COMP%] {\n    max-height: 400px;\n  }\n\n  .scroll-indicator[_ngcontent-%COMP%] {\n    bottom: 90px;\n    right: 25px;\n  }\n}\n\n\n\n@media (min-width: 1200px) {\n  .modal-body[_ngcontent-%COMP%] {\n    max-height: 600px;\n  }\n}\n\n.modal-footer[_ngcontent-%COMP%] {\n  border-top: 1px solid #dee2e6;\n  padding: 0.75rem 1.25rem;\n}\n\n.modal-footer[_ngcontent-%COMP%]   .w-100[_ngcontent-%COMP%] {\n  width: 100%;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    1404:
    /*!********************************************************************************************************!*\
      !*** ./src/app/@core/components/admission-candidate-agreement/admission-candidate-agreement.module.ts ***!
      \********************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AdmissionCandidateAgreementModule": function AdmissionCandidateAgreementModule() {
          return (
            /* binding */
            _AdmissionCandidateAgreementModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _api_admission_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../api/admission.service */
      78891);
      /* harmony import */


      var _admission_candidate_agreement_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ./admission-candidate-agreement.component */
      2596);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var _AdmissionCandidateAgreementModule = /*#__PURE__*/_createClass(function _AdmissionCandidateAgreementModule() {
        _classCallCheck(this, _AdmissionCandidateAgreementModule);
      });

      _AdmissionCandidateAgreementModule.ɵfac = function AdmissionCandidateAgreementModule_Factory(t) {
        return new (t || _AdmissionCandidateAgreementModule)();
      };

      _AdmissionCandidateAgreementModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineNgModule"]({
        type: _AdmissionCandidateAgreementModule
      });
      _AdmissionCandidateAgreementModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
        providers: [_api_admission_service__WEBPACK_IMPORTED_MODULE_0__.AdmissionService],
        imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_4__.TranslateModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbButtonModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbSpinnerModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbIconModule]]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsetNgModuleScope"](_AdmissionCandidateAgreementModule, {
          declarations: [_admission_candidate_agreement_component__WEBPACK_IMPORTED_MODULE_1__.AdmissionCandidateAgreementComponent],
          imports: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_4__.TranslateModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbButtonModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbSpinnerModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbIconModule],
          exports: [_admission_candidate_agreement_component__WEBPACK_IMPORTED_MODULE_1__.AdmissionCandidateAgreementComponent]
        });
      })();
      /***/

    },

    /***/
    11741:
    /*!*****************************************************************************************************************!*\
      !*** ./src/app/@core/components/select-admission-payment-methods/select-admission-payment-methods.component.ts ***!
      \*****************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "SelectAdmissionPaymentMethodsComponent": function SelectAdmissionPaymentMethodsComponent() {
          return (
            /* binding */
            _SelectAdmissionPaymentMethodsComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../data/code */
      93605);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _api_admission_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../api/admission.service */
      78891);
      /* harmony import */


      var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @ng-select/ng-select */
      21499);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @angular/forms */
      93324);

      var _c0 = ["selectAdmissionPaymentMethods"];

      var _SelectAdmissionPaymentMethodsComponent = /*#__PURE__*/function () {
        function _SelectAdmissionPaymentMethodsComponent(toastr, ref, admissionService) {
          _classCallCheck(this, _SelectAdmissionPaymentMethodsComponent);

          this.toastr = toastr;
          this.ref = ref;
          this.admissionService = admissionService;
          this.placeholder = 'Select Payment Method';
          this.methodName = null;
          this.isDisabled = false;
          this.allowManualPayment = false;
          this.isVaNumberAvailable = false;
          this.isNonVaActive = false;
          this.anyPaymentGatewayActive = false;
          this.methodChanged = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
          this.loading = false;
          this.subscription = null;
          this.paymentGatewayAvailable = false;
          this.items = [];
          this.item = null;
          this.error = null;
        }

        return _createClass(_SelectAdmissionPaymentMethodsComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.getPaymentMethods();
          }
        }, {
          key: "ngOnChanges",
          value: function ngOnChanges(changes) {
            var _this9 = this;

            this.item = null;

            if (changes.methodName || changes.isDisabled) {
              if (changes.methodName) {
                this.methodName = changes.methodName.currentValue;
              }

              if (this.isDisabled) {
                this.getPaymentMethods();
              }

              if (this.items.length > 0) {
                this.item = this.items.find(function (i) {
                  return i.method_name === _this9.methodName;
                });
                this.onChangeSelected(this.item);
              } else {
                this.getPaymentMethods();
              }
            }
          }
        }, {
          key: "getPaymentMethods",
          value: function getPaymentMethods() {
            var _this10 = this;

            if (this.subscription) {
              this.subscription.unsubscribe();
            }

            var data = {
              is_va_number_available: this.isVaNumberAvailable,
              is_non_va_active: this.isNonVaActive,
              any_payment_gateway_active: this.anyPaymentGatewayActive
            };
            this.loading = true;
            this.subscription = this.admissionService.getPaymentMethods(data).subscribe(function (res) {
              if (res.status) {
                _this10.items = res.data; // kalau ngga ada akses manual payment, langsung disable aja dan hard code Payment Gateway

                if (!_this10.allowManualPayment) {
                  _this10.isDisabled = true;
                  _this10.methodName = 'Payment Gateway';
                }

                if (_this10.methodName) {
                  _this10.item = _this10.items.find(function (i) {
                    return i.method_name === _this10.methodName;
                  });

                  _this10.onChangeSelected(_this10.item);
                }
              } else {
                _this10.error = res.message;

                _this10.toastr.danger(_this10.error, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this10.loading = false;

              _this10.ref.detectChanges();
            }, function (err) {
              _this10.error = _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error;

              _this10.toastr.danger(_this10.error, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this10.loading = false;

              _this10.ref.detectChanges();
            });
          }
        }, {
          key: "onChangeSelected",
          value: function onChangeSelected(item) {
            if (!item) {
              this.item = null;
              this.methodChanged.emit(null);
              return;
            }

            this.methodChanged.emit(item.method_name);
          }
        }]);
      }();

      _SelectAdmissionPaymentMethodsComponent.ɵfac = function SelectAdmissionPaymentMethodsComponent_Factory(t) {
        return new (t || _SelectAdmissionPaymentMethodsComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_2__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_api_admission_service__WEBPACK_IMPORTED_MODULE_1__.AdmissionService));
      };

      _SelectAdmissionPaymentMethodsComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
        type: _SelectAdmissionPaymentMethodsComponent,
        selectors: [["skr-select-admission-payment-methods"]],
        viewQuery: function SelectAdmissionPaymentMethodsComponent_Query(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵviewQuery"](_c0, 5);
          }

          if (rf & 2) {
            var _t;

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵloadQuery"]()) && (ctx.selectAdmissionPaymentMethods = _t.first);
          }
        },
        inputs: {
          placeholder: "placeholder",
          methodName: "methodName",
          isDisabled: "isDisabled",
          allowManualPayment: "allowManualPayment",
          isVaNumberAvailable: "isVaNumberAvailable",
          isNonVaActive: "isNonVaActive",
          anyPaymentGatewayActive: "anyPaymentGatewayActive"
        },
        outputs: {
          methodChanged: "methodChanged"
        },
        features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵNgOnChangesFeature"]],
        decls: 2,
        vars: 4,
        consts: [["placeholder", "Select Payment Method", "bindLabel", "method_name", 3, "ngModel", "disabled", "items", "loading", "change", "ngModelChange"], ["selectAdmissionPaymentMethods", ""]],
        template: function SelectAdmissionPaymentMethodsComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ng-select", 0, 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("change", function SelectAdmissionPaymentMethodsComponent_Template_ng_select_change_0_listener($event) {
              return ctx.onChangeSelected($event);
            })("ngModelChange", function SelectAdmissionPaymentMethodsComponent_Template_ng_select_ngModelChange_0_listener($event) {
              return ctx.item = $event;
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx.item)("disabled", ctx.isDisabled)("items", ctx.items)("loading", ctx.loading);
          }
        },
        directives: [_ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__.NgSelectComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgModel],
        styles: [".ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    5515:
    /*!**************************************************************************************************************!*\
      !*** ./src/app/@core/components/select-admission-payment-methods/select-admission-payment-methods.module.ts ***!
      \**************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "SelectAdmissionPaymentMethodsModule": function SelectAdmissionPaymentMethodsModule() {
          return (
            /* binding */
            _SelectAdmissionPaymentMethodsModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/common */
      16274);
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


      var _api_admission_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../api/admission.service */
      78891);
      /* harmony import */


      var _select_admission_payment_methods_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ./select-admission-payment-methods.component */
      11741);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var _SelectAdmissionPaymentMethodsModule = /*#__PURE__*/_createClass(function _SelectAdmissionPaymentMethodsModule() {
        _classCallCheck(this, _SelectAdmissionPaymentMethodsModule);
      });

      _SelectAdmissionPaymentMethodsModule.ɵfac = function SelectAdmissionPaymentMethodsModule_Factory(t) {
        return new (t || _SelectAdmissionPaymentMethodsModule)();
      };

      _SelectAdmissionPaymentMethodsModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineNgModule"]({
        type: _SelectAdmissionPaymentMethodsModule
      });
      _SelectAdmissionPaymentMethodsModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
        providers: [_api_admission_service__WEBPACK_IMPORTED_MODULE_0__.AdmissionService],
        imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__.NgSelectModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule]]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsetNgModuleScope"](_SelectAdmissionPaymentMethodsModule, {
          declarations: [_select_admission_payment_methods_component__WEBPACK_IMPORTED_MODULE_1__.SelectAdmissionPaymentMethodsComponent],
          imports: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__.NgSelectModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule],
          exports: [_select_admission_payment_methods_component__WEBPACK_IMPORTED_MODULE_1__.SelectAdmissionPaymentMethodsComponent]
        });
      })();
      /***/

    },

    /***/
    9580:
    /*!*************************************!*\
      !*** ./src/app/@core/utils/sort.ts ***!
      \*************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "dynamicSortMultiple": function dynamicSortMultiple() {
          return (
            /* binding */
            _dynamicSortMultiple
          );
        },

        /* harmony export */
        "dynamicSort": function dynamicSort() {
          return (
            /* binding */
            _dynamicSort
          );
        }
        /* harmony export */

      });

      function _dynamicSortMultiple() {
        for (var _len = arguments.length, props = new Array(_len), _key = 0; _key < _len; _key++) {
          props[_key] = arguments[_key];
        }

        /*
         * save the arguments object as it will be overwritten
         * note that arguments object is an array-like object
         * consisting of the names of the properties to sort by
         */
        return function (obj1, obj2) {
          var i = 0;
          var result = 0;
          var numberOfProperties = props.length;
          /* try getting a different result from 0 (equal)
           * as long as we have extra properties to compare
           */

          while (result === 0 && i < numberOfProperties) {
            result = _dynamicSort(props[i])(obj1, obj2);
            i++;
          }

          return result;
        };
      }

      function _dynamicSort(property) {
        var sortOrder = 1;

        if (property[0] === '-') {
          sortOrder = -1;
          property = property.substr(1);
        }

        return function (a, b) {
          /* next line works with strings and numbers,
           * and you may want to customize it to your needs
           */
          if (a[property] < b[property]) {
            return -1 * sortOrder;
          }

          var result = a[property] > b[property] ? 1 : 0;
          return result * sortOrder;
        };
      }
      /***/

    },

    /***/
    94684:
    /*!*****************************************************************************************!*\
      !*** ./src/app/@theme/components/select-options/school-level/school-level.component.ts ***!
      \*****************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "SchoolLevelComponent": function SchoolLevelComponent() {
          return (
            /* binding */
            _SchoolLevelComponent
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


      var _core_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../../@core/utils/local-storage.service */
      74216);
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

      var _c0 = ["selectSchoolLevel"];

      function SchoolLevelComponent_ng_template_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](0);
        }

        if (rf & 2) {
          var item_r2 = ctx.item;

          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", item_r2.school_level_name || "Unnamed group", " ");
        }
      }

      var _SchoolLevelComponent = /*#__PURE__*/function () {
        function _SchoolLevelComponent(admissionService, toastr, ref, localStorageService) {
          _classCallCheck(this, _SchoolLevelComponent);

          this.admissionService = admissionService;
          this.toastr = toastr;
          this.ref = ref;
          this.localStorageService = localStorageService;
          this.localStorageName = 'client.select_school_level';
          this.loading = false;
          this.all = false;
          this.placeholder = 'Select School Level';
          this.shape = 'Rectangle';
          this.size = 'medium';
          this.multiple = false;
          this.isDisabled = false;
          this.school_level_id = null;
          this.schoolIds = [];
          this.sameLevel = false;
          this.schoolLevelChanged = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
          this.selectedItem = null;
          this.items = [];
          this.text = false;
        }

        return _createClass(_SchoolLevelComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.getSchoolLevels();
          }
        }, {
          key: "onChangeSelected",
          value: function onChangeSelected() {
            if (!this.selectedItem) {
              this.selectedItem = null;
              this.schoolLevelChanged.emit(null);
              return;
            }

            this.schoolLevelChanged.emit(this.selectedItem);
            this.onSaveLocalStorage();
          }
        }, {
          key: "getSchoolLevels",
          value: function getSchoolLevels() {
            var _this11 = this;

            this.selectedItem = null;
            this.items = [];

            if (this.isDisabled) {
              return;
            }

            this.loading = true;

            if (this.subscriber) {
              this.subscriber.unsubscribe();
            }

            this.subscriber = this.admissionService.getAdmissionFilteredSchoolLevels({
              school_ids: this.schoolIds,
              same_level: this.sameLevel
            }).subscribe(function (res) {
              if (res.status) {
                _this11.items = res.data.slice();

                if (_this11.school_level_id) {
                  _this11.selectedItem = _this11.items.find(function (t) {
                    return t.school_level_id === _this11.school_level_id;
                  });

                  _this11.schoolLevelChanged.emit(_this11.selectedItem);
                } else {
                  _this11.onCheckLocalStorage();
                }
              } else {
                _this11.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this11.loading = false;

              _this11.ref.detectChanges();
            }, function (err) {
              _this11.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this11.loading = false;

              _this11.ref.detectChanges();
            });
          }
        }, {
          key: "onCheckLocalStorage",
          value: function onCheckLocalStorage() {
            var _this12 = this;

            this.localStorageService.getItem(this.localStorageName).subscribe(function (response) {
              if (!response) {
                return;
              }

              var val_json = null;
              val_json = response;
              _this12.selectedItem = _this12.items.find(function (school_level) {
                return school_level.school_level_id === val_json.school_level_id;
              });

              if (!_this12.selectedItem) {
                _this12.loading = false;

                _this12.ref.detectChanges();
              }

              _this12.onChangeSelected();

              _this12.loading = false;

              _this12.ref.detectChanges();
            });
          }
        }, {
          key: "onSaveLocalStorage",
          value: function onSaveLocalStorage() {
            if (!this.selectedItem) {
              return;
            }

            this.localStorageService.setItem(this.localStorageName, {
              school_level_id: this.selectedItem.school_level_id
            });
          }
        }, {
          key: "ngOnChanges",
          value: function ngOnChanges(changes) {
            if (changes.schoolIds) {
              this.getSchoolLevels();
            }
          }
        }]);
      }();

      _SchoolLevelComponent.ɵfac = function SchoolLevelComponent_Factory(t) {
        return new (t || _SchoolLevelComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_1__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_4__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_3__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_core_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_2__.LocalStorageService));
      };

      _SchoolLevelComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
        type: _SchoolLevelComponent,
        selectors: [["skr-select-school-level"]],
        viewQuery: function SchoolLevelComponent_Query(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵviewQuery"](_c0, 5);
          }

          if (rf & 2) {
            var _t;

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵloadQuery"]()) && (ctx.selectSchoolLevel = _t.first);
          }
        },
        inputs: {
          all: "all",
          placeholder: "placeholder",
          shape: "shape",
          size: "size",
          multiple: "multiple",
          isDisabled: "isDisabled",
          school_level_id: "school_level_id",
          schoolIds: "schoolIds",
          sameLevel: "sameLevel"
        },
        outputs: {
          schoolLevelChanged: "schoolLevelChanged"
        },
        features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵNgOnChangesFeature"]],
        decls: 5,
        vars: 10,
        consts: [["bindLabel", "school_level_name", 3, "items", "placeholder", "multiple", "ngModel", "disabled", "ngModelChange", "change"], ["selectSchoolLevel", ""]],
        template: function SchoolLevelComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ng-select", 0, 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ngModelChange", function SchoolLevelComponent_Template_ng_select_ngModelChange_0_listener($event) {
              return ctx.selectedItem = $event;
            })("change", function SchoolLevelComponent_Template_ng_select_change_0_listener() {
              return ctx.onChangeSelected();
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](2, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](3, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](4, SchoolLevelComponent_ng_template_4_Template, 1, 1, "ng-template");

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpropertyInterpolate2"]("placeholder", "", ctx.all ? "All" : _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](2, 6, "Select"), " ", ctx.text == true ? "School Level" : _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](3, 8, "School Level"), "");

            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("items", ctx.items)("multiple", ctx.multiple)("ngModel", ctx.selectedItem)("disabled", ctx.isDisabled);
          }
        },
        directives: [_ng_select_ng_select__WEBPACK_IMPORTED_MODULE_5__.NgSelectComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgModel],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_7__.TranslatePipe],
        styles: [".ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"]
      });
      /***/
    },

    /***/
    62671:
    /*!**************************************************************************************!*\
      !*** ./src/app/@theme/components/select-options/school-level/school-level.module.ts ***!
      \**************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "SchoolLevelModule": function SchoolLevelModule() {
          return (
            /* binding */
            _SchoolLevelModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _school_level_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./school-level.component */
      94684);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @ng-select/ng-select */
      21499);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var _SchoolLevelModule = /*#__PURE__*/_createClass(function _SchoolLevelModule() {
        _classCallCheck(this, _SchoolLevelModule);
      });

      _SchoolLevelModule.ɵfac = function SchoolLevelModule_Factory(t) {
        return new (t || _SchoolLevelModule)();
      };

      _SchoolLevelModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({
        type: _SchoolLevelModule
      });
      _SchoolLevelModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({
        imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbSelectModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbLayoutModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbCardModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbSpinnerModule, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__.NgSelectModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule]]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](_SchoolLevelModule, {
          declarations: [_school_level_component__WEBPACK_IMPORTED_MODULE_0__.SchoolLevelComponent],
          imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbSelectModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbLayoutModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbCardModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbSpinnerModule, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__.NgSelectModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule],
          exports: [_school_level_component__WEBPACK_IMPORTED_MODULE_0__.SchoolLevelComponent]
        });
      })();
      /***/

    }
  }]);
})();