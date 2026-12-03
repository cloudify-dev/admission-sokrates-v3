(function () {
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

  (self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["src_app_pages_admission_test-score_test-score_module_ts"], {
    /***/
    20640:
    /*!*******************************************************************************************!*\
      !*** ./src/app/pages/admission/test-score/test-score-input/test-score-input.component.ts ***!
      \*******************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "TestScoreInputComponent": function TestScoreInputComponent() {
          return (
            /* binding */
            _TestScoreInputComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../@core/data/code */
      93605);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! sweetalert2 */
      3420);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_1__);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var angular_progress_bar__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! angular-progress-bar */
      23235);
      /* harmony import */


      var _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../../@theme/components/select-options/academic-year/academic-year.component */
      51266);
      /* harmony import */


      var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.component */
      23414);
      /* harmony import */


      var _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../../@core/components/select-batch/select-batch.component */
      35860);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../../@theme/components/status-loading/status-loading.component */
      43107);
      /* harmony import */


      var _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! @sweetalert2/ngx-sweetalert2 */
      38402);
      /* harmony import */


      var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
      /*! @ng-select/ng-select */
      21499);

      function TestScoreInputComponent_div_10_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "div", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](1, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](2, "nb-alert", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("textContent", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](3, 1, "other.menu_admission.test_score.no_candidate_found"));
        }
      }

      function TestScoreInputComponent_ng_container_11_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](1, "div", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](2, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](3, "progress-bar", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](4, "span", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](6, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](7, "span", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("progress", ctx_r1.percentage)("color", "#488aff");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"]("From Maximum Accepted Quota : ", ctx_r1.batchData[0].max_accepted, "");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"]("Total Passed / Accepted : ", ctx_r1.acceptedCount, "");
        }
      }

      function TestScoreInputComponent_ng_container_12_ng_container_1_ng_container_13_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](1, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](2, "td", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](4, "td", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](5, "progress-bar", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](6, "span", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](8, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](9, "span", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var yearLevel_r8 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"](" ", yearLevel_r8.year_level_name, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("progress", yearLevel_r8.percentage)("color", "#488aff");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"]("From Maximum Accepted Quota : ", yearLevel_r8.max_accepted, "");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"]("Total Passed / Accepted : ", yearLevel_r8.accepted, "");
        }
      }

      function TestScoreInputComponent_ng_container_12_ng_container_1_ng_container_25_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](1, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](2, "td", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](4, "td", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](5, "progress-bar", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](6, "span", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](8, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](9, "span", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var yearLevel_r10 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"](" ", yearLevel_r10.year_level_name, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("progress", yearLevel_r10.percentage)("color", "#488aff");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"]("From Maximum Accepted Quota : ", yearLevel_r10.max_accepted, "");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"]("Total Passed / Accepted : ", yearLevel_r10.accepted, "");
        }
      }

      function TestScoreInputComponent_ng_container_12_ng_container_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](1, "div", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](2, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](3, "div", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](4, "table", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](5, "thead", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](6, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](7, "th", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](10, "th");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](11, "Progress");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](12, "tbody");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](13, TestScoreInputComponent_ng_container_12_ng_container_1_ng_container_13_Template, 11, 5, "ng-container", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](14, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](15, "div", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](16, "table", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](17, "thead", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](18, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](19, "th", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](20);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](21, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](22, "th");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](23, "Progress");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](24, "tbody");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](25, TestScoreInputComponent_ng_container_12_ng_container_1_ng_container_25_Template, 11, 5, "ng-container", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](9, 4, "other.menu_admission.batch.add.year_level_name"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngForOf", ctx_r4.yearLevels[0]);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](21, 6, "other.menu_admission.batch.add.year_level_name"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngForOf", ctx_r4.yearLevels[1]);
        }
      }

      function TestScoreInputComponent_ng_container_12_ng_container_2_ng_container_13_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](1, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](2, "td", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](4, "td", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](5, "progress-bar", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](6, "span", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](8, "br");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](9, "span", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var yearLevel_r13 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"](" ", yearLevel_r13.year_level_name, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("progress", yearLevel_r13.percentage)("color", "#488aff");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"]("From Maximum Accepted Quota : ", yearLevel_r13.max_accepted, "");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"]("Total Passed / Accepted : ", yearLevel_r13.accepted, "");
        }
      }

      function TestScoreInputComponent_ng_container_12_ng_container_2_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](1, "div", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](2, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](3, "div", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](4, "table", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](5, "thead", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](6, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](7, "th", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](10, "th");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](11, "Progress");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](12, "tbody");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](13, TestScoreInputComponent_ng_container_12_ng_container_2_ng_container_13_Template, 11, 5, "ng-container", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](9, 2, "other.menu_admission.batch.add.year_level_name"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngForOf", ctx_r5.yearLevelsOriginal);
        }
      }

      function TestScoreInputComponent_ng_container_12_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](1, TestScoreInputComponent_ng_container_12_ng_container_1_Template, 26, 8, "ng-container", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](2, TestScoreInputComponent_ng_container_12_ng_container_2_Template, 14, 4, "ng-container", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx_r2.yearLevelsOriginal.length > 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx_r2.yearLevelsOriginal.length <= 3);
        }
      }

      function TestScoreInputComponent_ng_container_13_ng_container_4_ng_container_14_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](1, "th", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var column_r19 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("colSpan", column_r19.assessments.length);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](column_r19.criteria_name);
        }
      }

      function TestScoreInputComponent_ng_container_13_ng_container_4_ng_container_19_th_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "th");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var assessment_r24 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"](" ", assessment_r24.assessment_name, " ");
        }
      }

      function TestScoreInputComponent_ng_container_13_ng_container_4_ng_container_19_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](1, TestScoreInputComponent_ng_container_13_ng_container_4_ng_container_19_th_1_Template, 2, 1, "th", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var column_r21 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngForOf", column_r21.assessments);
        }
      }

      function TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_ng_container_6_div_2_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](1, "strong");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](3, 1, "other.menu_admission.test_score.waiting_listed"));
        }
      }

      function TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_ng_container_6_input_3_Template(rf, ctx) {
        if (rf & 1) {
          var _r39 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "input", 43);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("change", function TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_ng_container_6_input_3_Template_input_change_0_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵrestoreView"](_r39);

            var scoreIndex_r34 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]().index;

            var candidateIndex_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]().index;

            var ctx_r37 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](3);

            return ctx_r37.onChangeScore($event.target.value, candidateIndex_r27, scoreIndex_r34);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](1, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var score_r33 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]().$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](1, 3, "other.menu_admission.test_score.input_score"));

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("disabled", score_r33 === null)("ngModel", score_r33 ? score_r33.test_score : null);
        }
      }

      var _c0 = function _c0(a0, a1) {
        return {
          "red-background": a0,
          "yellow-background": a1
        };
      };

      function TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_ng_container_6_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](1, "td", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](2, TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_ng_container_6_div_2_Template, 4, 3, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](3, TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_ng_container_6_input_3_Template, 2, 5, "input", 42);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var score_r33 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngClass", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpureFunction2"](3, _c0, score_r33 !== null && score_r33.score_updated === false, score_r33.is_waiting_list));

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", score_r33.is_waiting_list);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", !score_r33.is_waiting_list && score_r33.schedule_id);
        }
      }

      var _c1 = function _c1(a0) {
        return {
          "yellow-background": a0
        };
      };

      function TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_td_7_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](0, "td", 44);
        }

        if (rf & 2) {
          var row_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]().$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngClass", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpureFunction1"](1, _c1, row_r26.scores.length > 0 ? row_r26.scores[0].is_waiting_list : false));
        }
      }

      function TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_td_8_ng_container_1_ng_select_1_Template(rf, ctx) {
        if (rf & 1) {
          var _r49 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "ng-select", 48);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("change", function TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_td_8_ng_container_1_ng_select_1_Template_ng_select_change_0_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵrestoreView"](_r49);

            var candidateIndex_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](3).index;

            var ctx_r47 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](3);

            return ctx_r47.onChangeResult($event, candidateIndex_r27);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](1, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](3).$implicit;

          var ctx_r45 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](1, 3, "other.menu_admission.test_attendance.select_status"));

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("items", ctx_r45.status)("ngModel", row_r26.test_result);
        }
      }

      function TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_td_8_ng_container_1_button_2_Template(rf, ctx) {
        if (rf & 1) {
          var _r53 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "button", 49);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("click", function TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_td_8_ng_container_1_button_2_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵrestoreView"](_r53);

            var candidateIndex_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](3).index;

            var ctx_r51 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](3);

            return ctx_r51.onAddToWaitingList(candidateIndex_r27);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](1, " Add to Waiting List ");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
        }
      }

      function TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_td_8_ng_container_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](1, TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_td_8_ng_container_1_ng_select_1_Template, 2, 5, "ng-select", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](2, TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_td_8_ng_container_1_button_2_Template, 2, 0, "button", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var row_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](2).$implicit;

          var ctx_r43 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx_r43.percentage < 100 || row_r26.test_result === true);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx_r43.percentage >= 100 && row_r26.test_result !== true);
        }
      }

      function TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_td_8_ng_container_2_ng_select_1_Template(rf, ctx) {
        if (rf & 1) {
          var _r59 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "ng-select", 48);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("change", function TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_td_8_ng_container_2_ng_select_1_Template_ng_select_change_0_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵrestoreView"](_r59);

            var candidateIndex_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](3).index;

            var ctx_r57 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](3);

            return ctx_r57.onChangeResult($event, candidateIndex_r27);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](1, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](3).$implicit;

          var ctx_r55 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](1, 3, "other.menu_admission.test_attendance.select_status"));

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("items", ctx_r55.status)("ngModel", row_r26.test_result);
        }
      }

      function TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_td_8_ng_container_2_button_2_Template(rf, ctx) {
        if (rf & 1) {
          var _r63 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "button", 49);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("click", function TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_td_8_ng_container_2_button_2_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵrestoreView"](_r63);

            var candidateIndex_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](3).index;

            var ctx_r61 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](3);

            return ctx_r61.onAddToWaitingList(candidateIndex_r27);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](1, " Add to Waiting List ");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
        }
      }

      function TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_td_8_ng_container_2_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](1, TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_td_8_ng_container_2_ng_select_1_Template, 2, 5, "ng-select", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](2, TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_td_8_ng_container_2_button_2_Template, 2, 0, "button", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var row_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](2).$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", row_r26.can_change_result && !row_r26.candidate_year_level_is_full || row_r26.test_result === true);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", row_r26.candidate_year_level_is_full && row_r26.test_result !== true);
        }
      }

      function TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_td_8_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "td", 45);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](1, TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_td_8_ng_container_1_Template, 3, 2, "ng-container", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](2, TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_td_8_ng_container_2_Template, 3, 2, "ng-container", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r30 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx_r30.yearLevelsOriginal.length === 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx_r30.yearLevelsOriginal.length > 0);
        }
      }

      function TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_td_9_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](0, "td", 44);
        }

        if (rf & 2) {
          var row_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]().$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngClass", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpureFunction1"](1, _c1, row_r26.scores.length > 0 ? row_r26.scores[0].is_waiting_list : false));
        }
      }

      function TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_td_10_Template(rf, ctx) {
        if (rf & 1) {
          var _r68 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "td", 50);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerStart"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](2, "input", 51);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("input", function TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_td_10_Template_input_input_2_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵrestoreView"](_r68);

            var candidateIndex_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]().index;

            var ctx_r66 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](3);

            return ctx_r66.onChangeComment($event, candidateIndex_r27);
          })("ngModelChange", function TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_td_10_Template_input_ngModelChange_2_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵrestoreView"](_r68);

            var row_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]().$implicit;

            return row_r26.notes = $event;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]().$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](3, 2, "other.menu_admission.test_score.comment"));

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngModel", row_r26.notes);
        }
      }

      function TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "tr", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](1, "td", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](2, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](4, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](6, TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_ng_container_6_Template, 4, 6, "ng-container", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](7, TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_td_7_Template, 1, 3, "td", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](8, TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_td_8_Template, 3, 2, "td", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](9, TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_td_9_Template, 1, 3, "td", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](10, TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_td_10_Template, 4, 4, "td", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r26 = ctx.$implicit;
          var candidateIndex_r27 = ctx.index;

          var ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngClass", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpureFunction1"](8, _c1, row_r26.scores.length > 0 ? row_r26.scores[0].is_waiting_list : false));

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](row_r26.candidate_name);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"]("Year Level: ", row_r26.year_level_name, "");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngForOf", row_r26.scores);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx_r18.rows[candidateIndex_r27].scores.length > 0 && ctx_r18.rows[candidateIndex_r27].scores[0].is_waiting_list);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx_r18.rows[candidateIndex_r27].scores.length > 0 && !ctx_r18.rows[candidateIndex_r27].scores[0].is_waiting_list);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx_r18.rows[candidateIndex_r27].scores.length > 0 && ctx_r18.rows[candidateIndex_r27].scores[0].is_waiting_list);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx_r18.rows[candidateIndex_r27].scores.length > 0 ? !ctx_r18.rows[candidateIndex_r27].scores[0].is_waiting_list : false);
        }
      }

      var _c2 = function _c2(a0, a1, a7, a8) {
        return {
          title: a0,
          text: a1,
          showCloseButton: true,
          showCancelButton: true,
          icon: "warning",
          cancelButtonColor: "#cc8800",
          confirmButtonColor: "#3085d6",
          confirmButtonText: a7,
          cancelButtonText: a8,
          reverseButtons: true
        };
      };

      function TestScoreInputComponent_ng_container_13_ng_container_4_Template(rf, ctx) {
        if (rf & 1) {
          var _r73 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](1, "div", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](2, "button", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("click", function TestScoreInputComponent_ng_container_13_ng_container_4_Template_button_click_2_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵrestoreView"](_r73);

            var ctx_r72 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](2);

            return ctx_r72.onClickLmstScoreSync();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](3, " LMST Score Sync ");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](4, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](6, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](7, "div", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](8, "table", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](9, "thead", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](10, "tr", 28);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](11, "th", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](12);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](13, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](14, TestScoreInputComponent_ng_container_13_ng_container_4_ng_container_14_Template, 3, 2, "ng-container", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](15, "th", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](16);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](17, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](18, "tr", 28);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](19, TestScoreInputComponent_ng_container_13_ng_container_4_ng_container_19_Template, 2, 1, "ng-container", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](20, "tbody", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](21, TestScoreInputComponent_ng_container_13_ng_container_4_tr_21_Template, 11, 10, "tr", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](22, "div", 33);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](23, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](24, "button", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("confirm", function TestScoreInputComponent_ng_container_13_ng_container_4_Template_button_confirm_24_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵrestoreView"](_r73);

            var ctx_r74 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](2);

            return ctx_r74.onCancel();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](25, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](26, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](27, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](28, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](29);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](30, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](31, "button", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("confirm", function TestScoreInputComponent_ng_container_13_ng_container_4_Template_button_confirm_31_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵrestoreView"](_r73);

            var ctx_r75 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](2);

            return ctx_r75.onSave();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](32, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](33, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](34, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](35, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](36);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](37, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("nbSpinner", ctx_r15.loading.lmst_score_sync);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](6, 14, "other.menu_admission.test_score.red_message_tooltip"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](13, 16, "other.menu_admission.test_attendance.candidate_name"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngForOf", ctx_r15.columns);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](17, 18, "other.menu_admission.test_score.result"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngForOf", ctx_r15.columns);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngForOf", ctx_r15.rows);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("disabled", ctx_r15.loading.save)("swal", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpureFunction4"](40, _c2, _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](25, 20, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](26, 22, "other.menu_admission.batch.add.your_change_will_not_be_saved"), _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](27, 24, "other.menu_admission.batch.add.yes"), _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](28, 26, "main.cancel")));

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](30, 28, "main.cancel"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("disabled", !ctx_r15.form.controls["batch_id"].value || ctx_r15.rows.length === 0 || ctx_r15.columns.length == 0)("nbSpinner", ctx_r15.loading.save)("swal", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpureFunction4"](45, _c2, _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](32, 30, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](33, 32, "other.menu_admission.batch.add.are_you_sure_to_add_this_batch"), _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](34, 34, "OK"), _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](35, 36, "main.cancel")));

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](37, 38, "main.save"), " ");
        }
      }

      function TestScoreInputComponent_ng_container_13_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](1, "div", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](2, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](3, "skr-status-loading", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](4, TestScoreInputComponent_ng_container_13_ng_container_4_Template, 38, 50, "ng-container", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("show", ctx_r3.loading.participant);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", !ctx_r3.loading.participant);
        }
      }

      var _TestScoreInputComponent = /*#__PURE__*/function () {
        function _TestScoreInputComponent(ref, admissionService, toastr, router, route, translate, progressBar) {
          _classCallCheck(this, _TestScoreInputComponent);

          this.ref = ref;
          this.admissionService = admissionService;
          this.toastr = toastr;
          this.router = router;
          this.route = route;
          this.translate = translate;
          this.progressBar = progressBar;
          this.error = {
            test_input_score: 'No Candidate Found'
          };
          this.loading = {
            participant: false,
            save: false,
            lmst_score_sync: false
          };
          this.subscription = {
            participant: null,
            save: null,
            me: null,
            waitingList: null,
            lmst_score_sync: null
          };
          this.status = [{
            label: 'PASS',
            value: true
          }, {
            label: 'NOT PASS',
            value: false
          }];
          this.data = [{
            candidate_id: 1,
            candidate_name: 'Ahmad',
            batch_id: 123,
            scores: [{
              candidate_id: 1,
              schedule_participant_id: 1,
              schedule_criteria_id: 1,
              assessment_id: 138,
              result_id: 1,
              test_result: false,
              score_id: 1,
              test_score: 70
            }]
          }];
          this.rows = [];
          this.columns = [];
          this.scores = [];
          this.batchData = [];
          this.percentage = 0;
          this.disabled = false;
          this.acceptedCount = 0;
          this.yearLevelsOriginal = [];
          this.yearLevels = [[], []];
          this.criteriaColumnIndexMapping = [];
        }

        return _createClass(_TestScoreInputComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.initForm();
          }
        }, {
          key: "initForm",
          value: function initForm() {
            this.form = new _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormGroup({
              academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormControl(null),
              angkatan: new _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormControl(null),
              school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormControl(null),
              school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormControl(null),
              batch_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormControl(null),
              enable_year_level_batch_quota: new _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormControl(false),
              enroll_year_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormControl(null)
            });
          }
        }, {
          key: "onChangeAcademicYear",
          value: function onChangeAcademicYear(item) {
            this.form.controls['academic_year'].setValue(item ? item.academic_year_val : null);
            this.form.controls['school_location_id'].setValue(null);
            this.form.controls['school_level_id'].setValue(null);
            this.form.controls['batch_id'].setValue(null);
          }
        }, {
          key: "onChangeSchoolLevelAndLocation",
          value: function onChangeSchoolLevelAndLocation(item) {
            this.form.controls['school_location_id'].setValue(item ? item.school_location_id : null);
            this.form.controls['school_level_id'].setValue(item ? item.school_level_id : null);
            this.form.controls['batch_id'].setValue(null);
          }
        }, {
          key: "onChangeBatch",
          value: function onChangeBatch(item) {
            this.form.controls['batch_id'].setValue(item ? item.batch_id : null);
            this.getParticipants();
          }
        }, {
          key: "onChangeScore",
          value: function onChangeScore(item, candidateIndex, scoreIndex) {
            this.rows[candidateIndex].scores[scoreIndex].test_score = item;
          }
        }, {
          key: "onChangeComment",
          value: function onChangeComment(item, candidateIndex) {
            this.rows[candidateIndex].notes = item ? item.target.value : null;
            return;
          }
        }, {
          key: "onChangeResult",
          value: function onChangeResult(item, candidateIndex) {
            var _this = this;

            var _a, _b;

            var previousValue = this.rows[candidateIndex].test_result;

            if (!item && previousValue === false) {
              return;
            }

            this.rows[candidateIndex].test_result = item ? item.value : null; // intinya, ini validasi kalau ngga ada max_accepted, maka stepnya sampai di sini saja, tidak perlu dilanjutkan ke bawah
            // validasi kalau tidak ada max_accepted dan max_register

            if (this.batchData[0].max_accepted === null && this.batchData[0].max_register === null) {
              return;
            } else if ( // validasi kalau tidak ada max_accepted tapi ada max_register dan value dari max_register tidak sama dengan 0
            this.batchData[0].max_accepted === null && this.batchData[0].max_register !== null && this.batchData[0].max_register > 0) {
              return;
            } // kalau ternyata ada max_accepted tapi value dari item yang dipilih itu undefined


            if (typeof item === 'undefined') {
              // kurangi 1 acceptedCount, artinya itu dideselect
              this.acceptedCount--; // recalculate percentage

              this.percentage = this.acceptedCount / this.batchData[0].max_accepted * 100; // validasi kalau batchnya per year level

              if (this.yearLevelsOriginal.length > 0) {
                // reset value array
                this.yearLevels = [[], []];
                var currentCandidate = this.rows[candidateIndex]; // validasi dulu yang originalnya

                var findYearLevelOriginalIndex = (_a = this.yearLevelsOriginal.findIndex(function (yearLevel) {
                  return yearLevel.year_level_id === +currentCandidate.enroll_year_level_id;
                })) !== null && _a !== void 0 ? _a : -1; // kalau ketemu indexnya

                if (findYearLevelOriginalIndex !== -1) {
                  this.yearLevelsOriginal[findYearLevelOriginalIndex].accepted_count--;
                  this.yearLevelsOriginal[findYearLevelOriginalIndex].percentage = +this.yearLevelsOriginal[findYearLevelOriginalIndex].accepted_count / +this.yearLevelsOriginal[findYearLevelOriginalIndex].max_accepted * 100; // validasi kalau ternyata di year level itu sudah full untuk accepted quotanya (percentage = 100)

                  if (this.yearLevelsOriginal[findYearLevelOriginalIndex].percentage === 100) {
                    this.rows.map(function (candidate) {
                      if (+candidate.enroll_year_level_id === +_this.yearLevelsOriginal[findYearLevelOriginalIndex].year_level_id) {
                        candidate.can_change_result = false;
                        candidate.candidate_year_level_is_full = true;
                      }
                    });
                  } else {
                    this.rows.map(function (candidate) {
                      if (+candidate.enroll_year_level_id === +_this.yearLevelsOriginal[findYearLevelOriginalIndex].year_level_id) {
                        candidate.can_change_result = true;
                        candidate.candidate_year_level_is_full = false;
                      }
                    });
                  } // validasi khusus untuk year level yang lebih dari 3


                  if (this.yearLevelsOriginal.length > 3) {
                    var yearLevelLength = this.yearLevelsOriginal.length;
                    var index = 0;
                    this.yearLevelsOriginal.forEach(function (yearLevel) {
                      if (index < Math.round(yearLevelLength / 2)) {
                        _this.yearLevels[0].push(yearLevel);
                      } else {
                        _this.yearLevels[1].push(yearLevel);
                      }

                      index++;
                    });
                  }
                } else {
                  // kalau ngga ketemu, kasih toastr error dan langsung return
                  this.toastr.danger('Failed to find year level index.', _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                  return;
                }
              }

              this.rows[candidateIndex].test_result = false;
              return;
            }

            var afterValue = this.rows[candidateIndex].test_result;

            if (previousValue === false && afterValue === null || previousValue === null && afterValue === false) {
              return;
            } else {
              if (item && item.value === true) {
                this.acceptedCount++;
              } else {
                if (this.acceptedCount > 0) {
                  this.acceptedCount--;
                }
              }

              this.percentage = this.acceptedCount / this.batchData[0].max_accepted * 100; // validasi kalau batchnya per year level

              if (this.yearLevelsOriginal.length > 0) {
                // reset value array
                this.yearLevels = [[], []];
                var _currentCandidate = this.rows[candidateIndex]; // validasi dulu yang originalnya

                var _findYearLevelOriginalIndex = (_b = this.yearLevelsOriginal.findIndex(function (yearLevel) {
                  return yearLevel.year_level_id === +_currentCandidate.enroll_year_level_id;
                })) !== null && _b !== void 0 ? _b : -1;

                if (_findYearLevelOriginalIndex !== -1) {
                  if (item && item.value === true) {
                    this.yearLevelsOriginal[_findYearLevelOriginalIndex].accepted_count++;
                  } else {
                    if (this.yearLevelsOriginal[_findYearLevelOriginalIndex].accepted_count > 0) {
                      this.yearLevelsOriginal[_findYearLevelOriginalIndex].accepted_count--;
                    }
                  }

                  this.yearLevelsOriginal[_findYearLevelOriginalIndex].percentage = +this.yearLevelsOriginal[_findYearLevelOriginalIndex].accepted_count / +this.yearLevelsOriginal[_findYearLevelOriginalIndex].max_accepted * 100;

                  if (this.yearLevelsOriginal[_findYearLevelOriginalIndex].percentage === 100) {
                    this.rows.map(function (candidate) {
                      if (candidate.enroll_year_level_id === +_this.yearLevelsOriginal[_findYearLevelOriginalIndex].year_level_id) {
                        candidate.can_change_result = false;
                        candidate.candidate_year_level_is_full = true;
                      }
                    });
                  } else {
                    this.rows.map(function (candidate) {
                      if (candidate.enroll_year_level_id === +_this.yearLevelsOriginal[_findYearLevelOriginalIndex].year_level_id) {
                        candidate.can_change_result = true;
                        candidate.candidate_year_level_is_full = false;
                      }
                    });
                  } // validasi khusus untuk year level yang lebih dari 3


                  if (this.yearLevelsOriginal.length > 3) {
                    var _yearLevelLength = this.yearLevelsOriginal.length;
                    var _index = 0;
                    this.yearLevelsOriginal.forEach(function (yearLevel) {
                      if (_index < Math.round(_yearLevelLength / 2)) {
                        _this.yearLevels[0].push(yearLevel);
                      } else {
                        _this.yearLevels[1].push(yearLevel);
                      }

                      _index++;
                    });
                  }
                }
              }
            }
          }
        }, {
          key: "getParticipants",
          value: function getParticipants() {
            var _this2 = this;

            if (!this.form.controls['batch_id'].value) {
              return;
            }

            this.criteriaColumnIndexMapping = [];
            this.ref.detectChanges();

            if (this.subscription.participant) {
              this.subscription.participant.unsubscribe();
            }

            this.loading.participant = true;
            this.subscription.participant = this.admissionService.scoreParticipants(this.form.value).subscribe(function (res) {
              var _a, _b, _c, _d;

              if (res.status) {
                _this2.batchData = ((_a = res.data) === null || _a === void 0 ? void 0 : _a.batchData) || []; // Modifikasi rows untuk menangani scores yang kosong
                // this.rows = (res.data?.rows || []).map((row) => {
                //   if (!row.scores || row.scores.length === 0) {
                //     row.scores = [
                //       {
                //         is_waiting_list: false,
                //         test_score: null,
                //         score_updated: false,
                //         criteria_id: this.columns[0]?.criteria_id, // ambil criteria_id pertama jika ada
                //       },
                //     ];
                //   }
                //   return row;
                // });

                _this2.rows = ((_b = res.data) === null || _b === void 0 ? void 0 : _b.rows) || []; // mapping lagi row.scoresnya supaya jumlahnya sama seperti columns

                if (((_c = res.data) === null || _c === void 0 ? void 0 : _c.columns.length) > 0) {
                  _this2.rows.forEach(function (row) {
                    // const filteredScoresByColumns = res.data?.columns.filter(
                    //   (column: any) => !row.scores.some((score: any) => +score.criteria_id === +column.criteria_id),
                    // );
                    var _a; // console.log('filteredScoresByColumns', filteredScoresByColumns);
                    // filter lagi filteredScoresByColumns dengan assessment_id


                    (_a = res.data) === null || _a === void 0 ? void 0 : _a.columns.forEach(function (filteredScore) {
                      var _row$scores;

                      var filteredAssessments = filteredScore.assessments.filter(function (assessment) {
                        return !row.scores.some(function (score) {
                          return +score.assessment_id === +assessment.assessment_id;
                        });
                      });
                      row.scores = (_row$scores = row.scores).concat.apply(_row$scores, _toConsumableArray(filteredAssessments));
                    }); // make sure buat sort by ASCENDING
                    // sort by assessment_id dulu

                    row.scores = row.scores.sort(function (a, b) {
                      return +a.assessment_id - +b.assessment_id;
                    }); // baru sort by criteria_id

                    row.scores = row.scores.sort(function (a, b) {
                      return +a.criteria_id - +b.criteria_id;
                    });
                  });
                } // Modifikasi rows untuk menangani scores yang kosong


                _this2.columns = ((_d = res.data) === null || _d === void 0 ? void 0 : _d.columns) || [{
                  criteria_id: 0
                }]; // make sure buat sort by ASCENDING
                // sort by assessment_id dulu

                _this2.columns.forEach(function (column) {
                  column.assessments = column.assessments.sort(function (a, b) {
                    return +a.assessment_id - +b.assessment_id;
                  });
                }); // baru sort by criteria_id


                _this2.columns = _this2.columns.sort(function (a, b) {
                  return +a.criteria_id - +b.criteria_id;
                });

                if (_this2.batchData[0].max_accepted !== null && _this2.batchData[0].max_accepted > 0) {
                  _this2.acceptedCount = _this2.batchData[0].accepted;
                  _this2.percentage = _this2.acceptedCount / _this2.batchData[0].max_accepted * 100;
                } // validasi kalau batchnya per year level


                if (_this2.batchData[0].year_levels.length > 0) {
                  // inisiasi percentage dan accepted_count
                  _this2.batchData[0].year_levels.forEach(function (yearLevel) {
                    // set nilai accepted ke accepted_count
                    yearLevel.accepted_count = yearLevel.accepted;
                    yearLevel.percentage = +yearLevel.accepted_count / +yearLevel.max_accepted * 100;
                  }); // langsung set ke this.yearLevelsOriginal


                  _this2.yearLevelsOriginal = _this2.batchData[0].year_levels; // validasi untuk semua year level kalau persentasenya sudah 100

                  _this2.yearLevelsOriginal.forEach(function (yearLevel) {
                    if (yearLevel.percentage === 100) {
                      // kalau udah 100, set supaya candidate lain tidak bisa diinput lagi statusnya
                      _this2.rows.map(function (candidate) {
                        if (candidate.enroll_year_level_id === +yearLevel.year_level_id) {
                          candidate.can_change_result = false;
                          candidate.candidate_year_level_is_full = true;
                        }
                      });
                    } else {
                      // kalau belum 100, set supaya semua candidate bisa diinput lagi statusnya
                      _this2.rows.map(function (candidate) {
                        if (candidate.enroll_year_level_id === +yearLevel.year_level_id) {
                          candidate.can_change_result = true;
                          candidate.candidate_year_level_is_full = false;
                        }
                      });
                    }
                  }); // validasi khusus untuk year level yang lebih dari 3


                  if (_this2.yearLevelsOriginal.length > 3) {
                    var yearLevelLength = _this2.yearLevelsOriginal.length;
                    var index = 0;

                    _this2.yearLevelsOriginal.forEach(function (yearLevel) {
                      if (index < Math.round(yearLevelLength / 2)) {
                        _this2.yearLevels[0].push(yearLevel);
                      } else {
                        _this2.yearLevels[1].push(yearLevel);
                      }

                      index++;
                    });
                  }
                }
              } else {
                _this2.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this2.loading.participant = false;

              _this2.ref.detectChanges();
            }, function (err) {
              _this2.loading.participant = false;

              _this2.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this2.ref.detectChanges();
            });
          }
        }, {
          key: "onCancel",
          value: function onCancel() {
            this.router.navigate(["../"], {
              relativeTo: this.route
            });
          }
        }, {
          key: "onSave",
          value: function onSave() {
            var _this3 = this;

            var isAllowed = true;

            if (this.subscription.save) {
              this.subscription.save.unsubscribe();
            }

            this.loading.save = true;

            if (this.batchData[0].max_accepted !== null && this.batchData[0].max_accepted > 0) {
              if (this.acceptedCount > this.batchData[0].max_accepted) {
                isAllowed = false;
                this.toastr.danger('Max. Accepted Quota exceeds', _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                this.loading.save = false;
              }
            }

            if (isAllowed) {
              this.subscription.save = this.admissionService.saveScore(Object.assign(Object.assign({}, this.form.value), {
                participants: this.rows
              })).subscribe(function (res) {
                if (res.status) {
                  _this3.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.data_saved, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);

                  _this3.onCancel();
                } else {
                  _this3.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                }

                _this3.loading.save = false;

                _this3.ref.detectChanges();
              }, function (err) {
                _this3.loading.save = false;

                _this3.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

                _this3.ref.detectChanges();
              });
            }
          }
        }, {
          key: "onAddToWaitingList",
          value: function onAddToWaitingList(candidateIndex) {
            var _this4 = this;

            // buat konfirmasi swal dulu
            sweetalert2__WEBPACK_IMPORTED_MODULE_1___default().fire({
              title: this.translate.instant('other.menu_admission.test_score.waiting_list_confirmation_title'),
              text: this.translate.instant('other.menu_admission.test_score.waiting_list_confirmation_text'),
              icon: 'warning',
              confirmButtonColor: '#3085d6',
              confirmButtonText: this.translate.instant('other.menu_admission.test_score.waiting_list_confirmation_button'),
              showCancelButton: true,
              cancelButtonColor: '#d33',
              cancelButtonText: this.translate.instant('other.menu_admission.test_score.waiting_list_confirmation_cancel'),
              reverseButtons: true
            }).then(function (result) {
              if (result.isConfirmed) {
                if (_this4.subscription.waitingList) {
                  _this4.subscription.waitingList.unsubscribe();
                }

                _this4.subscription.waitingList = _this4.admissionService.addToWaitingList(_this4.rows[candidateIndex]).subscribe(function (res) {
                  if (res.status) {
                    // pop up swal, kalo pencet ok, refresh participants
                    sweetalert2__WEBPACK_IMPORTED_MODULE_1___default().fire(_this4.translate.instant('other.menu_admission.test_score.waiting_list_confirmation_success'), _this4.translate.instant('other.menu_admission.test_score.waiting_list_confirmation_success_text'), 'success').then(function () {
                      _this4.getParticipants();
                    });
                  } else {
                    sweetalert2__WEBPACK_IMPORTED_MODULE_1___default().fire(_this4.translate.instant('other.menu_admission.test_score.waiting_list_confirmation_error_title'), res.message, 'error');
                  }
                }, function (err) {
                  sweetalert2__WEBPACK_IMPORTED_MODULE_1___default().fire('Error', _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, 'error');
                });
              }
            });
          }
        }, {
          key: "onClickLmstScoreSync",
          value: function onClickLmstScoreSync() {
            var _this5 = this;

            if (this.subscription.lmst_score_sync) {
              this.subscription.lmst_score_sync.unsubscribe();
            }

            this.loading.lmst_score_sync = true;
            this.subscription.lmst_score_sync = this.admissionService.lmstScoreSync(Object.assign({}, this.form.value)).subscribe(function (res) {
              if (res.status) {
                _this5.toastr.success(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.data_saved, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);

                _this5.getParticipants();
              } else {
                _this5.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this5.loading.lmst_score_sync = false;

              _this5.ref.detectChanges();
            }, function (err) {
              _this5.loading.lmst_score_sync = false;

              _this5.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this5.ref.detectChanges();
            });
          }
        }]);
      }();

      _TestScoreInputComponent.ɵfac = function TestScoreInputComponent_Factory(t) {
        return new (t || _TestScoreInputComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_7__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_2__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_10__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_10__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_11__.TranslateService), _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdirectiveInject"](angular_progress_bar__WEBPACK_IMPORTED_MODULE_12__.ProgressBarModule));
      };

      _TestScoreInputComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineComponent"]({
        type: _TestScoreInputComponent,
        selectors: [["skr-test-score-input"]],
        decls: 14,
        vars: 15,
        consts: [["status", "basic", "xmlns", "http://www.w3.org/1999/html"], [1, "row", 3, "formGroup"], [1, "col-md-3", "form-group"], [3, "academicYearChanged"], [3, "academicYear", "isDisabled", "schoolLevelAndLocationChanged"], [3, "academicYear", "isDisabled", "schoolLevelId", "placeholder", "schoolLocationId", "isUsedForRead", "batchChanged"], ["class", "row", 4, "ngIf"], [4, "ngIf"], [1, "row"], [1, "col-md-12"], ["status", "warning", 3, "textContent"], [3, "progress", "color"], [1, "text-xs"], [1, "row", "mt-3"], [1, "col-md-6"], [1, "table-responsive"], ["id", "table_year_level", 1, "table", "table-bordered", "table-sm"], [1, "text-center", "thead-dark", "text-nowrap"], [2, "width", "30%"], [4, "ngFor", "ngForOf"], [1, "text-center", "align-middle", 2, "width", "30%"], [1, "text-center", "align-middle"], [1, "mt-3", 3, "show"], [1, "text-right", "mb-3"], ["nbButton", "", "size", "medium", "status", "success", 3, "nbSpinner", "click"], [2, "background-color", "rgb(219, 68, 68)", "color", "white", "padding", "10px", "margin-bottom", "10px"], [1, "table", "table-bordered"], [1, "table-dark"], [1, "text-center", "bg-dark", "text-white", "font-weight-bold"], ["colspan", "1", "rowspan", "2", 1, "align-middle"], ["colspan", "2", "rowspan", "2", 1, "align-middle"], [1, "text-center"], ["class", "col-md-12", "class", "text-center", 4, "ngFor", "ngForOf"], [1, "row", "float-right"], ["nbButton", "", "status", "warning", "type", "button", 1, "mr-3", 3, "disabled", "swal", "confirm"], ["nbButton", "", "status", "success", 3, "disabled", "nbSpinner", "swal", "confirm"], [3, "colSpan"], [1, "col-md-4", 3, "ngClass"], [3, "ngClass", 4, "ngIf"], ["class", "col-md-2", 4, "ngIf"], ["class", "col-md-5", 4, "ngIf"], [2, "min-width", "6rem", 3, "ngClass"], ["fullWidth", "", "max", "100", "min", "0", "nbInput", "", "type", "number", 3, "disabled", "ngModel", "placeholder", "change", 4, "ngIf"], ["fullWidth", "", "max", "100", "min", "0", "nbInput", "", "type", "number", 3, "disabled", "ngModel", "placeholder", "change"], [3, "ngClass"], [1, "col-md-2"], ["bindLabel", "label", "bindValue", "value", 3, "items", "ngModel", "placeholder", "change", 4, "ngIf"], ["class", "btn btn-warning", 3, "click", 4, "ngIf"], ["bindLabel", "label", "bindValue", "value", 3, "items", "ngModel", "placeholder", "change"], [1, "btn", "btn-warning", 3, "click"], [1, "col-md-5"], ["nbInput", "", "type", "text", 1, "col-md-12", 2, "max-width", "none", 3, "ngModel", "placeholder", "input", "ngModelChange"]],
        template: function TestScoreInputComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "nb-card", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](1, "nb-card-body");

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](2, "div", 1);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](3, "div", 2);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](4, "skr-select-academic-year", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("academicYearChanged", function TestScoreInputComponent_Template_skr_select_academic_year_academicYearChanged_4_listener($event) {
              return ctx.onChangeAcademicYear($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](5, "div", 2);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](6, "skr-select-school-level-and-location-filtered", 4);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("schoolLevelAndLocationChanged", function TestScoreInputComponent_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_6_listener($event) {
              return ctx.onChangeSchoolLevelAndLocation($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](7, "div", 2);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](8, "skr-select-batch", 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("batchChanged", function TestScoreInputComponent_Template_skr_select_batch_batchChanged_8_listener($event) {
              return ctx.onChangeBatch($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](9, "translate");

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](10, TestScoreInputComponent_div_10_Template, 4, 3, "div", 6);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](11, TestScoreInputComponent_ng_container_11_Template, 9, 4, "ng-container", 7);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](12, TestScoreInputComponent_ng_container_12_Template, 3, 2, "ng-container", 7);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](13, TestScoreInputComponent_ng_container_13_Template, 5, 2, "ng-container", 7);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("formGroup", ctx.form);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](4);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("academicYear", ctx.form.get("academic_year").value)("isDisabled", !ctx.form.get("academic_year").value);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("academicYear", ctx.form.get("academic_year").value)("isDisabled", !ctx.form.get("school_level_id").value)("schoolLevelId", ctx.form.get("school_level_id").value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](9, 13, "other.menu_admission.test_schedule.add.all_registration_batch"))("schoolLocationId", ctx.form.get("school_location_id").value)("isUsedForRead", true);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", !ctx.form.get("batch_id").value);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx.form.get("batch_id").value && ctx.batchData.length > 0 && ctx.batchData[0].max_accepted !== null && ctx.batchData[0].max_accepted > 0 && !ctx.loading.participant);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx.yearLevelsOriginal.length > 0 && ctx.form.get("batch_id").value && ctx.batchData.length > 0 && ctx.batchData[0].max_accepted !== null && ctx.batchData[0].max_accepted > 0 && !ctx.loading.participant);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx.form.get("batch_id").value);
          }
        },
        directives: [_nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormGroupDirective, _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_3__.AcademicYearComponent, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_4__.SchoolLevelAndLocationFilteredComponent, _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_5__.SelectBatchComponent, _angular_common__WEBPACK_IMPORTED_MODULE_13__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbAlertComponent, _angular_common__WEBPACK_IMPORTED_MODULE_13__.NgForOf, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_6__.StatusLoadingComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbSpinnerDirective, _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_14__.SwalDirective, _angular_common__WEBPACK_IMPORTED_MODULE_13__.NgClass, _nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.MaxValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.MinValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.NumberValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.NgModel, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_15__.NgSelectComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_11__.TranslatePipe],
        styles: [".table-wrapper-scroll-y[_ngcontent-%COMP%] {\n  display: block;\n  max-height: 200px;\n  overflow-y: auto;\n  -ms-overflow-style: -ms-autohiding-scrollbar;\n}\n\n.red-background[_ngcontent-%COMP%] {\n  background-color: #db4444;\n}\n\n.yellow-background[_ngcontent-%COMP%] {\n  background-color: yellow;\n}\n\n  .ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    63071:
    /*!*****************************************************************************************!*\
      !*** ./src/app/pages/admission/test-score/test-score-list/test-score-list.component.ts ***!
      \*****************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "TestScoreListComponent": function TestScoreListComponent() {
          return (
            /* binding */
            _TestScoreListComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
      /*! rxjs/operators */
      88561);
      /* harmony import */


      var _core_data_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../@core/data/page */
      63784);
      /* harmony import */


      var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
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


      var _core_utils_scroll_layout__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../../@core/utils/scroll-layout */
      68049);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(
      /*! @ng-bootstrap/ng-bootstrap */
      72075);
      /* harmony import */


      var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../../@core/api/auth.service */
      20586);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../../@theme/components/select-options/academic-year/academic-year.component */
      51266);
      /* harmony import */


      var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.component */
      23414);
      /* harmony import */


      var _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! ../../../../@core/components/select-batch/select-batch.component */
      35860);
      /* harmony import */


      var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(
      /*! @ng-select/ng-select */
      21499);
      /* harmony import */


      var ng_apexcharts__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(
      /*! ng-apexcharts */
      96239);
      /* harmony import */


      var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! ../../../../@theme/components/status-loading/status-loading.component */
      43107);
      /* harmony import */


      var _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! ../../../../@theme/components/pagination/pagination.component */
      91301);
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! ../../../../@theme/directives/sortable-column.directive */
      16410);

      var _c0 = ["modalViewDetail"];
      var _c1 = ["dataTable"];

      function TestScoreListComponent_nb_card_0_div_14_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](1, "div", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](2, "nb-alert", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](3, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](4, "nb-icon", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](5, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](6, "\xA0 Please Select Batch!");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
        }
      }

      function TestScoreListComponent_nb_card_0_div_15_h6_10_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "h6");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](2, 1, "other.menu_admission.admission_report.no_data"));
        }
      }

      function TestScoreListComponent_nb_card_0_div_15_apx_chart_11_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](0, "apx-chart", 21);
        }

        if (rf & 2) {
          var ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("chart", ctx_r6.registerChartOptions.chart)("labels", ctx_r6.registerChartOptions.labels)("responsive", ctx_r6.registerChartOptions.responsive)("series", ctx_r6.registerChartOptions.series);
        }
      }

      function TestScoreListComponent_nb_card_0_div_15_h6_19_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "h6");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](2, 1, "other.menu_admission.admission_report.no_data"));
        }
      }

      function TestScoreListComponent_nb_card_0_div_15_apx_chart_20_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](0, "apx-chart", 21);
        }

        if (rf & 2) {
          var ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("chart", ctx_r8.acceptedChartOptions.chart)("labels", ctx_r8.acceptedChartOptions.labels)("responsive", ctx_r8.acceptedChartOptions.responsive)("series", ctx_r8.acceptedChartOptions.series);
        }
      }

      function TestScoreListComponent_nb_card_0_div_15_ng_container_22_button_6_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "button", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](1, "i", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](3, 1, "other.menu_admission.test_score.input_score"), " ");
        }
      }

      function TestScoreListComponent_nb_card_0_div_15_ng_container_22_div_13_th_4_Template(rf, ctx) {
        if (rf & 1) {
          var _r19 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "th", 42);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("sort", function TestScoreListComponent_nb_card_0_div_15_ng_container_22_div_13_th_4_Template_th_sort_0_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r19);

            var ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](5);

            return ctx_r18.onSort($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var col_r17 = ctx.$implicit;

          var ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵclassProp"]("is-sortable", col_r17.sortable)("skr-list-table__action-col", col_r17.prop === "actions");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("skrSortableColumn", col_r17)("pageParam", ctx_r15.pageParam);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](2, 7, col_r17.header), " ");
        }
      }

      function TestScoreListComponent_nb_card_0_div_15_ng_container_22_div_13_tr_6_Template(rf, ctx) {
        if (rf & 1) {
          var _r22 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](1, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](2, "span", 43);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](4, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](6, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](8, "td", 44);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](9, "div", 45);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](10, "button", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("click", function TestScoreListComponent_nb_card_0_div_15_ng_container_22_div_13_tr_6_Template_button_click_10_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r22);

            var row_r20 = restoredCtx.$implicit;

            var ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](5);

            return ctx_r21.onClickDetail(row_r20);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](11, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](12, "i", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r20 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](row_r20.school_name || "-");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](row_r20.school_level_name || "-");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](row_r20.candidate_name || "-");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("title", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](11, 4, "other.menu_admission.batch.list.detail"));
        }
      }

      function TestScoreListComponent_nb_card_0_div_15_ng_container_22_div_13_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "div", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](1, "table", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](2, "thead");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](3, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](4, TestScoreListComponent_nb_card_0_div_15_ng_container_22_div_13_th_4_Template, 3, 9, "th", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](5, "tbody");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](6, TestScoreListComponent_nb_card_0_div_15_ng_container_22_div_13_tr_6_Template, 13, 6, "tr", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngForOf", ctx_r12.columns);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngForOf", ctx_r12.rows);
        }
      }

      function TestScoreListComponent_nb_card_0_div_15_ng_container_22_ng_template_14_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "div", 48);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](2, 1, "main.data_not_found"));
        }
      }

      function TestScoreListComponent_nb_card_0_div_15_ng_container_22_Template(rf, ctx) {
        if (rf & 1) {
          var _r24 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](1, "div", 22, 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](3, "div", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](4, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](5, "div", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](6, TestScoreListComponent_nb_card_0_div_15_ng_container_22_button_6_Template, 4, 3, "button", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](7, "div", 28);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](8, "i", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](9, "input", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](10, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](11, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](12, "skr-status-loading", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](13, TestScoreListComponent_nb_card_0_div_15_ng_container_22_div_13_Template, 7, 2, "div", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](14, TestScoreListComponent_nb_card_0_div_15_ng_container_22_ng_template_14_Template, 3, 3, "ng-template", null, 33, _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplateRefExtractor"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](16, "div", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](17, "skr-pagination", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("pageChange", function TestScoreListComponent_nb_card_0_div_15_ng_container_22_Template_skr_pagination_pageChange_17_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r24);

            var ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](3);

            return ctx_r23.setPage($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var _r13 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵreference"](15);

          var ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx_r9.authService.userPermission[ctx_r9.permissions.input]);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](10, 10, "other.menu_admission.batch.list.search"));

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("formControl", ctx_r9.search);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](11, 12, "other.menu_admission.batch.list.search"));

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("show", ctx_r9.loading.table > 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx_r9.rows == null ? null : ctx_r9.rows.length)("ngIfElse", _r13);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("currentPage", ctx_r9.currentPage)("totalElements", ctx_r9.pageParam.total_elements)("pageSize", 50);
        }
      }

      function TestScoreListComponent_nb_card_0_div_15_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](1, "div", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](2, "div", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](3, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](4, "div", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](5, "div", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](6, "h5", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](8, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](9, "div", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](10, TestScoreListComponent_nb_card_0_div_15_h6_10_Template, 3, 3, "h6", 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](11, TestScoreListComponent_nb_card_0_div_15_apx_chart_11_Template, 1, 4, "apx-chart", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](12, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](13, "div", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](14, "div", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](15, "h5", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](16);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](17, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](18, "div", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](19, TestScoreListComponent_nb_card_0_div_15_h6_19_Template, 3, 3, "h6", 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](20, TestScoreListComponent_nb_card_0_div_15_apx_chart_20_Template, 1, 4, "apx-chart", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](21, "div", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](22, TestScoreListComponent_nb_card_0_div_15_ng_container_22_Template, 18, 14, "ng-container", 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](8, 7, "other.menu_admission.report.list.register"));

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx_r4.registerChartOptions.series === null);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx_r4.registerChartOptions.series !== null);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](17, 9, "other.menu_admission.report.list.accepted"));

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx_r4.acceptedChartOptions.series === null);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx_r4.acceptedChartOptions.series !== null);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", !ctx_r4.datatableHide);
        }
      }

      function TestScoreListComponent_nb_card_0_Template(rf, ctx) {
        if (rf & 1) {
          var _r26 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "nb-card");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](1, "nb-card-body", 2);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](2, "div", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](3, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](4, "div", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](5, "skr-select-academic-year", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("academicYearChanged", function TestScoreListComponent_nb_card_0_Template_skr_select_academic_year_academicYearChanged_5_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r26);

            var ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();

            return ctx_r25.onChangeAcademicYear($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](6, "div", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](7, "skr-select-school-level-and-location-filtered", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("schoolLevelAndLocationChanged", function TestScoreListComponent_nb_card_0_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_7_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r26);

            var ctx_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();

            return ctx_r27.onChangeSchoolLevelAndLocation($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](8, "div", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](9, "skr-select-batch", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("batchChanged", function TestScoreListComponent_nb_card_0_Template_skr_select_batch_batchChanged_9_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r26);

            var ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();

            return ctx_r28.onChangeBatch($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](10, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](11, "div", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](12, "ng-select", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("change", function TestScoreListComponent_nb_card_0_Template_ng_select_change_12_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r26);

            var ctx_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();

            return ctx_r29.onChangeStatus($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](13, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](14, TestScoreListComponent_nb_card_0_div_14_Template, 7, 0, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](15, TestScoreListComponent_nb_card_0_div_15_Template, 23, 11, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("formGroup", ctx_r0.paramForm);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("tag", "test_score_list");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("isDisabled", !ctx_r0.paramForm.get("academic_year").value)("academicYear", ctx_r0.paramForm.get("academic_year").value)("usingLocalStorage", false);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("academicYear", ctx_r0.paramForm.get("academic_year").value)("isDisabled", !ctx_r0.paramForm.get("school_level_id").value)("schoolLevelId", ctx_r0.paramForm.get("school_level_id").value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](10, 15, "other.menu_admission.test_schedule.add.all_registration_batch"))("isUsedForRead", true)("schoolLocationId", ctx_r0.paramForm.get("school_location_id").value);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](13, 17, "other.menu_admission.test_score.all_status"));

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("items", ctx_r0.status);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", !ctx_r0.paramForm.get("batch_id").value);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx_r0.paramForm.controls["batch_id"].value);
        }
      }

      function TestScoreListComponent_ng_template_1_tbody_68_tr_1_ng_container_6_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](1, "div", 70);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var assessment_r38 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](assessment_r38.assessment_name);
        }
      }

      function TestScoreListComponent_ng_template_1_tbody_68_tr_1_ng_container_8_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](1, "div", 70);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](3, "date");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var assessment_r39 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate3"]("", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind2"](3, 3, assessment_r39.test_date, "d LLLL yyyy"), ", ", assessment_r39.start_time, " - ", assessment_r39.end_time, "");
        }
      }

      function TestScoreListComponent_ng_template_1_tbody_68_tr_1_ng_container_10_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](1, "div", 70);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var assessment_r40 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](assessment_r40.test_score);
        }
      }

      function TestScoreListComponent_ng_template_1_tbody_68_tr_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](1, "td", 69);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](3, "td", 69);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](5, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](6, TestScoreListComponent_ng_template_1_tbody_68_tr_1_ng_container_6_Template, 3, 1, "ng-container", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](7, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](8, TestScoreListComponent_ng_template_1_tbody_68_tr_1_ng_container_8_Template, 4, 6, "ng-container", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](9, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](10, TestScoreListComponent_ng_template_1_tbody_68_tr_1_ng_container_10_Template, 3, 1, "ng-container", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](11, "td", 69);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](12, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](13);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var criteria_r34 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](criteria_r34.criteria_name);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](criteria_r34.criteria_min_score);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngForOf", criteria_r34.assessments);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngForOf", criteria_r34.assessments);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngForOf", criteria_r34.assessments);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵclassMapInterpolate1"]("font-weight-bold ", !criteria_r34.test_result ? "text-danger" : "text-success", "");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](!criteria_r34.test_result ? "NOT PASS" : "PASS");
        }
      }

      function TestScoreListComponent_ng_template_1_tbody_68_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "tbody", 68);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](1, TestScoreListComponent_ng_template_1_tbody_68_tr_1_Template, 14, 9, "tr", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r32 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngForOf", ctx_r32.row.criterias);
        }
      }

      function TestScoreListComponent_ng_template_1_Template(rf, ctx) {
        if (rf & 1) {
          var _r42 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "div", 49);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](1, "div", 50);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](2, "h6");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](5, "button", 51);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("click", function TestScoreListComponent_ng_template_1_Template_button_click_5_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r42);

            var d_r31 = restoredCtx.dismiss;
            return d_r31("dismiss");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](6, "span", 52);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](7, "\xD7");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](8, "div", 53);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](9, "div", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](10, "div", 54);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](11, "div", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](12, "div", 54);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](13, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](14);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](15, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](16, "div", 54);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](17, "span", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](18);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](19, "div", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](20, "div", 54);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](21, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](22);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](23, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](24, "div", 54);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](25, "span", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](26);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](27, "div", 54);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](28, "div", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](29, "div", 54);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](30, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](31);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](32, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](33, "div", 54);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](34, "span", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](35);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](36, "div", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](37, "div", 54);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](38, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](39);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](40, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](41, "div", 54);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](42, "span", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](43);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](44, "date");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](45, "div", 58);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](46, "div", 59);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](47, "table", 60);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](48, "thead", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](49, "tr", 62);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](50, "th");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](51);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](52, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](53, "th");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](54);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](55, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](56, "th");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](57);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](58, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](59, "th");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](60);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](61, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](62, "th");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](63);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](64, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](65, "th");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](66);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](67, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](68, TestScoreListComponent_ng_template_1_tbody_68_Template, 2, 1, "tbody", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](69, "div", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](70, "div", 65);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](71, "button", 66);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("click", function TestScoreListComponent_ng_template_1_Template_button_click_71_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r42);

            var d_r31 = restoredCtx.dismiss;
            return d_r31("dismiss");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](72, "nb-icon", 67);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](73);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](74, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("nbSpinner", ctx_r2.loading.view);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](4, 18, "Test Score Detail"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](15, 20, "other.menu_admission.test_score.form_number"));

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](ctx_r2.row ? ctx_r2.row.form_number : null);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](23, 22, "other.menu_admission.test_score.student_name"));

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](ctx_r2.row ? ctx_r2.row.candidate_name : null);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](32, 24, "other.menu_admission.test_score.gender"));

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](ctx_r2.row ? ctx_r2.row.gender : null);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](40, 26, "other.menu_admission.test_score.dob"));

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](ctx_r2.row ? _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind2"](44, 28, ctx_r2.row.date_of_birth, "fullDate") : null);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](52, 31, "menu.admission.test_criteria"));

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](55, 33, "other.menu_admission.test_score.min_score"));

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](58, 35, "other.menu_admission.test_score.test_assessment"));

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](61, 37, "other.menu_admission.test_score.test_date"));

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](64, 39, "other.menu_admission.test_score.score"));

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](67, 41, "other.menu_admission.test_score.result"));

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx_r2.row);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](74, 43, "main.close"), " ");
        }
      }

      var _TestScoreListComponent = /*#__PURE__*/function () {
        function _TestScoreListComponent(ref, admissionService, toastr, modal, authService, translate) {
          _classCallCheck(this, _TestScoreListComponent);

          this.ref = ref;
          this.admissionService = admissionService;
          this.toastr = toastr;
          this.modal = modal;
          this.authService = authService;
          this.translate = translate;
          this.loading = {
            table: 0,
            view: false
          };
          this.subscription = {
            table: null,
            view: null
          };
          this.pageParam = new _core_data_page__WEBPACK_IMPORTED_MODULE_0__.PageParam({
            sorts: [{
              prop: 'school_name',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_13__.SortDirection.asc
            }, {
              prop: 'school_level_name',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_13__.SortDirection.asc
            }, {
              prop: 'student_name',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_13__.SortDirection.asc
            }]
          });
          this.reportData = {
            max_register: [],
            max_accepted: []
          };
          this.permissions = {
            view: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_UPLOAD_TEST_SCORE_VIEW,
            input: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_UPLOAD_TEST_SCORE_ADD
          };
          this.rows = [];
          this.currentPage = 1;
          this.columns = [{
            prop: 'school_name',
            header: 'other.menu_admission.test_score.school_name',
            sortable: true
          }, {
            prop: 'school_level_name',
            header: 'other.menu_admission.test_score.school_level',
            sortable: true
          }, {
            prop: 'candidate_name',
            header: 'other.menu_admission.test_score.student_name',
            sortable: true
          }, {
            prop: 'actions',
            header: 'main.action',
            sortable: false
          }];
          this.batchData = [];
          this.search = new _angular_forms__WEBPACK_IMPORTED_MODULE_14__.FormControl(null);
          this.status = ['Pass', 'Not Pass'];
          this.modalRef = null;
          this.row = null;
          this.datatableHide = false;
        }

        return _createClass(_TestScoreListComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.initParamForm();
            this.initChartCategory();
          }
        }, {
          key: "initChartCategory",
          value: function initChartCategory() {
            this.registerChartOptions = {
              series: null,
              chart: {
                height: 350,
                type: 'bar'
              },
              plotOptions: {
                bar: {
                  horizontal: true
                }
              },
              colors: ['#00E396'],
              legend: {
                show: true,
                showForSingleSeries: true,
                customLegendItems: ['Actual', 'Expected'],
                markers: {
                  fillColors: ['#00E396', '#775DD0']
                }
              }
            };
            this.acceptedChartOptions = {
              series: null,
              chart: {
                height: 350,
                type: 'bar'
              },
              plotOptions: {
                bar: {
                  horizontal: true
                }
              },
              colors: ['#00E396'],
              legend: {
                show: true,
                showForSingleSeries: true,
                customLegendItems: ['Actual', 'Expected'],
                markers: {
                  fillColors: ['#00E396', '#775DD0']
                }
              }
            };
          }
        }, {
          key: "initParamForm",
          value: function initParamForm() {
            this.paramForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_14__.FormGroup({
              'academic_year': new _angular_forms__WEBPACK_IMPORTED_MODULE_14__.FormControl(null),
              'period_id': new _angular_forms__WEBPACK_IMPORTED_MODULE_14__.FormControl(null),
              'angkatan': new _angular_forms__WEBPACK_IMPORTED_MODULE_14__.FormControl(null),
              'school_location_id': new _angular_forms__WEBPACK_IMPORTED_MODULE_14__.FormControl(null),
              'school_level_id': new _angular_forms__WEBPACK_IMPORTED_MODULE_14__.FormControl(null),
              'year_level_id': new _angular_forms__WEBPACK_IMPORTED_MODULE_14__.FormControl(null),
              'pathway_id': new _angular_forms__WEBPACK_IMPORTED_MODULE_14__.FormControl(null),
              'batch_id': new _angular_forms__WEBPACK_IMPORTED_MODULE_14__.FormControl(null),
              'status_label': new _angular_forms__WEBPACK_IMPORTED_MODULE_14__.FormControl({
                value: null,
                disabled: true
              }),
              'status': new _angular_forms__WEBPACK_IMPORTED_MODULE_14__.FormControl(null)
            });
          }
        }, {
          key: "getScoreList",
          value: function getScoreList() {
            var _this6 = this;

            return this.admissionService.scoreList(Object.assign(Object.assign({}, _core_data_page__WEBPACK_IMPORTED_MODULE_0__.PageParam.encode(this.pageParam)), {
              search: this.search.value,
              academic_year: this.paramForm.controls['academic_year'].value,
              school_level_id: this.paramForm.controls['school_level_id'].value,
              school_location_id: this.paramForm.controls['school_location_id'].value,
              batch_id: this.paramForm.controls['batch_id'].value,
              test_result: this.paramForm.controls['status'].value
            })).pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_15__.map)(function (i) {
              if (i.status) {
                _this6.registerChartOptions.series = i.data['max_register_chart'];
                _this6.acceptedChartOptions.series = i.data['max_accepted_chart']; // this.categoryChartOptions.labels = 'Max. Registered Candidate';

                return {
                  data: i.data['lists'],
                  page: {
                    offset: i.meta.page.offset,
                    size: i.meta.page.size,
                    page_number: i.meta.page.page_number,
                    total_elements: i.meta.page.total_elements
                  }
                };
              } else {
                _this6.toastr.danger(i.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
              }
            }));
          }
        }, {
          key: "onSort",
          value: function onSort(event) {
            if (!event) {
              return;
            }

            this.pageParam.sorts = [{
              prop: event.prop,
              dir: event.dir === _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_13__.SortDirection.desc ? _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_13__.SortDirection.desc : _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_13__.SortDirection.asc
            }]; // get data & reset page

            this.setPage(1, true);
          }
        }, {
          key: "setPage",
          value: function setPage() {
            var _this7 = this;

            var pageNumber = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1;
            var reset = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            pageNumber = reset ? 1 : pageNumber || this.currentPage || 1;

            if (reset) {
              this.datatableHide = true;
              this.loading.table = 0;
              this.pageParam.resetPage(50);
              this.rows = [];
              this.currentPage = 1;
            }

            this.currentPage = pageNumber;
            this.pageParam.page_number = pageNumber - 1;
            this.pageParam.size = 50;
            this.pageParam.offset = (pageNumber - 1) * 15;
            this.loading.table++;
            this.ref.detectChanges();

            if (this.subscription.table) {
              this.subscription.table.unsubscribe();
            }

            this.subscription.table = this.getScoreList().subscribe(function (pagedData) {
              if (!pagedData) {
                _this7.loading.table--;

                _this7.ref.detectChanges();

                return;
              } // update total count


              _this7.pageParam.total_elements = pagedData.page.total_elements;
              _this7.rows = pagedData.data || [];
              _this7.loading.table--;
              _this7.datatableHide = false; // detect changes

              _this7.ref.detectChanges();

              _this7.scrollTableToTop();
            }, function (error) {
              _this7.datatableHide = false;
              _this7.loading.table--; // detect changes

              _this7.ref.detectChanges();
            });
          }
        }, {
          key: "scrollTableToTop",
          value: function scrollTableToTop() {
            (0, _core_utils_scroll_layout__WEBPACK_IMPORTED_MODULE_3__.scrollLayoutToTop)();
          }
        }, {
          key: "onChangeAcademicYear",
          value: function onChangeAcademicYear(item) {
            this.paramForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);
            this.paramForm.controls['period_id'].setValue(item ? item.period_id : null);
            this.paramForm.controls['angkatan'].setValue(item ? item.angkatan : null);
            this.paramForm.controls['school_location_id'].setValue(null);
            this.paramForm.controls['school_level_id'].setValue(null);
            this.paramForm.controls['batch_id'].setValue(null);
            this.paramForm.controls['status'].setValue(null);
            this.paramForm.controls['status_label'].setValue(null);
            this.paramForm.controls['status_label'].disable();
          }
        }, {
          key: "onChangeSchoolLevelAndLocation",
          value: function onChangeSchoolLevelAndLocation(item) {
            this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
            this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
            this.paramForm.controls['batch_id'].setValue(null);
            this.paramForm.controls['status'].setValue(null);
            this.paramForm.controls['status_label'].setValue(null);
            this.paramForm.controls['status_label'].disable();
          }
        }, {
          key: "onChangeBatch",
          value: function onChangeBatch(item) {
            this.registerChartOptions.series = null;
            this.acceptedChartOptions.series = null;
            this.paramForm.controls['batch_id'].setValue(item ? item.batch_id : null);
            this.paramForm.controls['status'].setValue(null);
            this.paramForm.controls['status_label'].setValue(null);
            item ? this.paramForm.controls['status_label'].enable() : this.paramForm.controls['status_label'].disable();

            if (!item) {
              return;
            }

            this.setPage(null, true);
          }
        }, {
          key: "onChangeStatus",
          value: function onChangeStatus(item) {
            this.paramForm.controls['status'].setValue(item ? item === 'Pass' : null);
            this.setPage(null, true);
          }
        }, {
          key: "onClickDetail",
          value: function onClickDetail(item) {
            this.getDetail(item);
            this.modalRef = this.modal.open(this.modalDetail, {
              size: 'xl',
              centered: true
            });
          }
        }, {
          key: "getDetail",
          value: function getDetail(item) {
            var _this8 = this;

            this.row = null;

            if (this.subscription.view) {
              this.subscription.view.unsubscribe();
            }

            this.loading.view = true;
            this.subscription.view = this.admissionService.scoreDetail(item.candidate_id, item.schedule_id).subscribe(function (res) {
              if (res.status) {
                _this8.row = res.data;
              } else {
                _this8.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);
              }

              _this8.loading.view = false;

              _this8.ref.detectChanges();
            }, function (err) {
              _this8.loading.view = false;

              _this8.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.error);

              _this8.ref.detectChanges();
            });
          }
        }, {
          key: "onUpload",
          value: function onUpload() {}
        }]);
      }();

      _TestScoreListComponent.ɵfac = function TestScoreListComponent_Factory(t) {
        return new (t || _TestScoreListComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_12__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_4__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_17__.NgbModal), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_5__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__.TranslateService));
      };

      _TestScoreListComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdefineComponent"]({
        type: _TestScoreListComponent,
        selectors: [["skr-test-score-list"]],
        viewQuery: function TestScoreListComponent_Query(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵviewQuery"](_c0, 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵviewQuery"](_c1, 5);
          }

          if (rf & 2) {
            var _t;

            _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵloadQuery"]()) && (ctx.modalDetail = _t.first);
            _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵloadQuery"]()) && (ctx.dataTable = _t.first);
          }
        },
        decls: 3,
        vars: 1,
        consts: [[4, "ngIf"], ["modalViewDetail", ""], [3, "formGroup"], [1, "col-md-12"], [1, "row"], [1, "col-md-3", "mb-3", "pl-0"], [3, "tag", "academicYearChanged"], [3, "isDisabled", "academicYear", "usingLocalStorage", "schoolLevelAndLocationChanged"], [3, "academicYear", "isDisabled", "schoolLevelId", "placeholder", "isUsedForRead", "schoolLocationId", "batchChanged"], ["formControlName", "status_label", 3, "placeholder", "items", "change"], ["class", "row", 4, "ngIf"], ["status", "warning"], ["icon", "alert-triangle", "pack", "eva", 2, "font-size", "1em"], [1, "row", "mb-6"], [1, "col-md-6", "mb-3"], [1, "card"], [1, "card-body"], [1, "card-title"], ["id", "chart-register", 1, "d-flex", "justify-content-center", "align-items-center"], [3, "chart", "labels", "responsive", "series", 4, "ngIf"], ["id", "chart-accepted", 1, "d-flex", "justify-content-center", "align-items-center"], [3, "chart", "labels", "responsive", "series"], [1, "skr-list-card"], ["dataTable", ""], [1, "skr-list-card__header"], [1, "skr-list-card__toolbar"], [1, "skr-list-card__actions"], ["type", "button", "class", "skr-list-btn skr-list-btn--success", "routerLink", "./input", 4, "ngIf"], [1, "skr-list-search"], ["aria-hidden", "true", 1, "fas", "fa-search", "skr-list-search__icon"], ["type", "text", 1, "skr-list-search__input", 3, "formControl", "placeholder"], [3, "show"], ["class", "skr-list-table-scroll", 4, "ngIf", "ngIfElse"], ["emptyTestScoreList", ""], [1, "d-flex", "justify-content-center", "mt-3"], [3, "currentPage", "totalElements", "pageSize", "pageChange"], ["type", "button", "routerLink", "./input", 1, "skr-list-btn", "skr-list-btn--success"], ["aria-hidden", "true", 1, "fas", "fa-pen", "skr-list-btn__icon"], [1, "skr-list-table-scroll"], [1, "skr-list-table"], [3, "skrSortableColumn", "pageParam", "is-sortable", "skr-list-table__action-col", "sort", 4, "ngFor", "ngForOf"], [4, "ngFor", "ngForOf"], [3, "skrSortableColumn", "pageParam", "sort"], [1, "skr-list-cell-title"], [1, "skr-list-table__action-col"], [1, "skr-list-action-group"], ["type", "button", 1, "skr-list-icon-btn", "skr-list-icon-btn--info", 3, "title", "click"], ["aria-hidden", "true", 1, "fas", "fa-eye"], [1, "skr-list-empty-row"], ["nbSpinnerSize", "giant", 1, "modal-content", 3, "nbSpinner"], [1, "modal-header"], ["aria-label", "Close", "type", "button", 1, "close", 3, "click"], ["aria-hidden", "true"], [1, "modal-body"], [1, "col-md-6"], [1, "row", "form-group"], [1, "text-xs"], [1, "text-sm", "font-weight-bold"], [1, "row", "mt-3", "p-md-3"], [1, "table-responsive"], [1, "table", "table-bordered"], [1, "table-dark"], [1, "text-center", "bg-dark", "text-white", "font-weight-bold"], ["class", "text-center", 4, "ngIf"], [1, "modal-footer"], [1, "d-flex", "justify-content-end", "align-items-end"], ["nbButton", "", "size", "small", "status", "danger", 3, "click"], ["icon", "close-outline", 1, "mr-1"], [1, "text-center"], [1, "align-middle"], [1, "border", "p-md-1"]],
        template: function TestScoreListComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](0, TestScoreListComponent_nb_card_0_Template, 16, 19, "nb-card", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](1, TestScoreListComponent_ng_template_1_Template, 75, 45, "ng-template", null, 1, _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplateRefExtractor"]);
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx.authService.userPermission[ctx.permissions.view]);
          }
        },
        directives: [_angular_common__WEBPACK_IMPORTED_MODULE_19__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.FormGroupDirective, _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_6__.AcademicYearComponent, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_7__.SchoolLevelAndLocationFilteredComponent, _core_components_select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_8__.SelectBatchComponent, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_20__.NgSelectComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.FormControlName, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbAlertComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbIconComponent, ng_apexcharts__WEBPACK_IMPORTED_MODULE_21__.ChartComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.FormControlDirective, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_9__.StatusLoadingComponent, _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_10__.PaginationComponent, _angular_router__WEBPACK_IMPORTED_MODULE_22__.RouterLink, _angular_common__WEBPACK_IMPORTED_MODULE_19__.NgForOf, _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_11__.SortableColumnDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbSpinnerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbButtonComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__.TranslatePipe, _angular_common__WEBPACK_IMPORTED_MODULE_19__.DatePipe],
        styles: [".card-test-score-detail[_ngcontent-%COMP%] {\n  width: 50rem;\n  height: auto;\n}\n\n  .ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    3628:
    /*!*************************************************************************!*\
      !*** ./src/app/pages/admission/test-score/test-score-routing.module.ts ***!
      \*************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "TestScoreRoutingModule": function TestScoreRoutingModule() {
          return (
            /* binding */
            _TestScoreRoutingModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _test_score_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./test-score.component */
      26512);
      /* harmony import */


      var _test_score_list_test_score_list_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ./test-score-list/test-score-list.component */
      63071);
      /* harmony import */


      var _test_score_input_test_score_input_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ./test-score-input/test-score-input.component */
      20640);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var routes = [{
        path: '',
        component: _test_score_component__WEBPACK_IMPORTED_MODULE_0__.TestScoreComponent,
        children: [{
          path: '',
          component: _test_score_list_test_score_list_component__WEBPACK_IMPORTED_MODULE_1__.TestScoreListComponent,
          data: {
            breadcrumb: {
              label: 'menu.admission.test_score',
              info: 'award-outline'
            }
          }
        }, {
          path: 'input',
          component: _test_score_input_test_score_input_component__WEBPACK_IMPORTED_MODULE_2__.TestScoreInputComponent,
          data: {
            breadcrumb: {
              label: 'menu.admission.test_score_input',
              info: 'award-outline'
            }
          }
        }]
      }];

      var _TestScoreRoutingModule = /*#__PURE__*/_createClass(function _TestScoreRoutingModule() {
        _classCallCheck(this, _TestScoreRoutingModule);
      });

      _TestScoreRoutingModule.ɵfac = function TestScoreRoutingModule_Factory(t) {
        return new (t || _TestScoreRoutingModule)();
      };

      _TestScoreRoutingModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineNgModule"]({
        type: _TestScoreRoutingModule
      });
      _TestScoreRoutingModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjector"]({
        imports: [[_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule.forChild(routes)], _angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsetNgModuleScope"](_TestScoreRoutingModule, {
          imports: [_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule],
          exports: [_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule]
        });
      })();
      /***/

    },

    /***/
    26512:
    /*!********************************************************************!*\
      !*** ./src/app/pages/admission/test-score/test-score.component.ts ***!
      \********************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "TestScoreComponent": function TestScoreComponent() {
          return (
            /* binding */
            _TestScoreComponent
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

      var _TestScoreComponent = /*#__PURE__*/function () {
        function _TestScoreComponent() {
          _classCallCheck(this, _TestScoreComponent);
        }

        return _createClass(_TestScoreComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {}
        }]);
      }();

      _TestScoreComponent.ɵfac = function TestScoreComponent_Factory(t) {
        return new (t || _TestScoreComponent)();
      };

      _TestScoreComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
        type: _TestScoreComponent,
        selectors: [["skr-test-score"]],
        decls: 1,
        vars: 0,
        template: function TestScoreComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "router-outlet");
          }
        },
        directives: [_angular_router__WEBPACK_IMPORTED_MODULE_1__.RouterOutlet],
        styles: ["ngx-datatable[_ngcontent-%COMP%] {\n  min-height: 10rem;\n  height: calc(100vh - 4 * 4.5rem);\n}\n\n.ngx-datatable.scroll-vertical[_ngcontent-%COMP%]   .datatable-body[_ngcontent-%COMP%] {\n  overflow-x: hidden;\n}\n\n.ngx-datatable.fixed-header[_ngcontent-%COMP%]   .datatable-header[_ngcontent-%COMP%]   .datatable-header-inner[_ngcontent-%COMP%]   .datatable-header-cell[_ngcontent-%COMP%] {\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  white-space: normal !important;\n  text-align: center !important;\n  vertical-align: middle !important;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    45131:
    /*!*****************************************************************!*\
      !*** ./src/app/pages/admission/test-score/test-score.module.ts ***!
      \*****************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "TestScoreModule": function TestScoreModule() {
          return (
            /* binding */
            _TestScoreModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _test_score_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./test-score-routing.module */
      3628);
      /* harmony import */


      var _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../admission-shared.module */
      28483);
      /* harmony import */


      var _theme_theme_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../@theme/theme.module */
      1230);
      /* harmony import */


      var _core_components_select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../@core/components/select-batch/select-batch.module */
      28490);
      /* harmony import */


      var _theme_components_select_options_academic_year_academic_year_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../@theme/components/select-options/academic-year/academic-year.module */
      34297);
      /* harmony import */


      var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module */
      74338);
      /* harmony import */


      var ng_apexcharts__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! ng-apexcharts */
      96239);
      /* harmony import */


      var _test_score_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ./test-score.component */
      26512);
      /* harmony import */


      var _test_score_list_test_score_list_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ./test-score-list/test-score-list.component */
      63071);
      /* harmony import */


      var _test_score_input_test_score_input_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! ./test-score-input/test-score-input.component */
      20640);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! @angular/core */
      42741); // Components


      var _TestScoreModule = /*#__PURE__*/_createClass(function _TestScoreModule() {
        _classCallCheck(this, _TestScoreModule);
      });

      _TestScoreModule.ɵfac = function TestScoreModule_Factory(t) {
        return new (t || _TestScoreModule)();
      };

      _TestScoreModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineNgModule"]({
        type: _TestScoreModule
      });
      _TestScoreModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineInjector"]({
        imports: [[_test_score_routing_module__WEBPACK_IMPORTED_MODULE_0__.TestScoreRoutingModule, _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__.AdmissionSharedModule, _theme_theme_module__WEBPACK_IMPORTED_MODULE_2__.ThemeModule, _core_components_select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_3__.SelectBatchModule, _theme_components_select_options_academic_year_academic_year_module__WEBPACK_IMPORTED_MODULE_4__.AcademicYearModule, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_module__WEBPACK_IMPORTED_MODULE_5__.SchoolLevelAndLocationFilteredModule, ng_apexcharts__WEBPACK_IMPORTED_MODULE_10__.NgApexchartsModule]]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵsetNgModuleScope"](_TestScoreModule, {
          declarations: [_test_score_component__WEBPACK_IMPORTED_MODULE_6__.TestScoreComponent, _test_score_list_test_score_list_component__WEBPACK_IMPORTED_MODULE_7__.TestScoreListComponent, _test_score_input_test_score_input_component__WEBPACK_IMPORTED_MODULE_8__.TestScoreInputComponent],
          imports: [_test_score_routing_module__WEBPACK_IMPORTED_MODULE_0__.TestScoreRoutingModule, _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__.AdmissionSharedModule, _theme_theme_module__WEBPACK_IMPORTED_MODULE_2__.ThemeModule, _core_components_select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_3__.SelectBatchModule, _theme_components_select_options_academic_year_academic_year_module__WEBPACK_IMPORTED_MODULE_4__.AcademicYearModule, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_module__WEBPACK_IMPORTED_MODULE_5__.SchoolLevelAndLocationFilteredModule, ng_apexcharts__WEBPACK_IMPORTED_MODULE_10__.NgApexchartsModule]
        });
      })();
      /***/

    }
  }]);
})();