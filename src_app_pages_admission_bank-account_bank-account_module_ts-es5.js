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

  (self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["src_app_pages_admission_bank-account_bank-account_module_ts"], {
    /***/
    12142:
    /*!***********************************************************************************************!*\
      !*** ./src/app/pages/admission/bank-account/bank-account-list/bank-account-list.component.ts ***!
      \***********************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "BankAccountListComponent": function BankAccountListComponent() {
          return (
            /* binding */
            _BankAccountListComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! @swimlane/ngx-datatable */
      85297);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! rxjs/operators */
      37299);
      /* harmony import */


      var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../@core/data/code */
      93605);
      /* harmony import */


      var _core_data_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../../../@core/data/page */
      63784);
      /* harmony import */


      var _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../../@core/data/permissions */
      19414);
      /* harmony import */


      var _core_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../../@core/dummy/dummy-data */
      5813);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../../@core/api/auth.service */
      20586);
      /* harmony import */


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../../@theme/components/status-loading/status-loading.component */
      43107);
      /* harmony import */


      var _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../../../../@theme/directives/sortable-column.directive */
      16410);
      /* harmony import */


      var _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(
      /*! @sweetalert2/ngx-sweetalert2 */
      38402);
      /* harmony import */


      var _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! ../../../../@theme/components/pagination/pagination.component */
      91301);
      /* harmony import */


      var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(
      /*! @ng-select/ng-select */
      21499);
      /* harmony import */


      var _core_components_select_multiple_school_location_select_multiple_school_location_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! ../../../../@core/components/select-multiple-school-location/select-multiple-school-location.component */
      47911);

      var _c0 = ["dataTable"];

      function BankAccountListComponent_nb_card_0_button_8_Template(rf, ctx) {
        if (rf & 1) {
          var _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "button", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function BankAccountListComponent_nb_card_0_button_8_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r12);

            var ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

            return ctx_r11.openAdd();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](1, "i", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](3, 1, "other.menu_admission.bank_account.list.add"), " ");
        }
      }

      function BankAccountListComponent_nb_card_0_div_15_th_4_Template(rf, ctx) {
        if (rf & 1) {
          var _r17 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "th", 28);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("sort", function BankAccountListComponent_nb_card_0_div_15_th_4_Template_th_sort_0_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r17);

            var ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);

            return ctx_r16.onSort($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var col_r15 = ctx.$implicit;

          var ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵclassProp"]("is-sortable", col_r15.sortable)("skr-list-table__action-col", col_r15.prop === "actions");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("skrSortableColumn", col_r15)("pageParam", ctx_r13.pageParam);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 7, col_r15.header), " ");
        }
      }

      function BankAccountListComponent_nb_card_0_div_15_tr_6_button_19_Template(rf, ctx) {
        if (rf & 1) {
          var _r23 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "button", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function BankAccountListComponent_nb_card_0_div_15_tr_6_button_19_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r23);

            var row_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]().$implicit;

            var ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);

            return ctx_r21.openEdit(row_r18);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](1, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "i", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("title", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](1, 1, "main.edit"));
        }
      }

      var _c1 = function _c1(a0, a1, a7, a8) {
        return {
          title: a0,
          text: a1,
          showCloseButton: true,
          showCancelButton: true,
          confirmButtonColor: "#3085d6",
          cancelButtonColor: "#cc8800",
          icon: "warning",
          cancelButtonText: a7,
          confirmButtonText: a8,
          reverseButtons: true
        };
      };

      function BankAccountListComponent_nb_card_0_div_15_tr_6_button_20_Template(rf, ctx) {
        if (rf & 1) {
          var _r26 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "button", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("confirm", function BankAccountListComponent_nb_card_0_div_15_tr_6_button_20_Template_button_confirm_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r26);

            var row_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]().$implicit;

            var ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);

            return ctx_r24["delete"](row_r18.bank_account_id);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](1, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](5, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](6, "i", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("title", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](1, 2, "main.delete"))("swal", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpureFunction4"](12, _c1, _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 4, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](3, 6, "other.menu_admission.bank_account.list.confirmation_delete"), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](4, 8, "main.cancel"), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](5, 10, "main.yes")));
        }
      }

      function BankAccountListComponent_nb_card_0_div_15_tr_6_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "span", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](4, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](8, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](10, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](11, "span", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](12);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](13, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](14, "span", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](15);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](16, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](17, "td", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](18, "div", 33);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](19, BankAccountListComponent_nb_card_0_div_15_tr_6_button_19_Template, 3, 3, "button", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](20, BankAccountListComponent_nb_card_0_div_15_tr_6_button_20_Template, 7, 17, "button", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r18 = ctx.$implicit;

          var ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](row_r18.bank_name || "-");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](row_r18.account_number || "-");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](row_r18.account_holder_name || "-");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](ctx_r14.scopeLabel(row_r18));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](ctx_r14.schoolsLabel(row_r18));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngClass", ctx_r14.getStatusClass(row_r18.is_active));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](16, 9, row_r18.is_active ? "other.menu_admission.bank_account.status.active" : "other.menu_admission.bank_account.status.inactive"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r14.auth.userPermission[ctx_r14.permissions.edit]);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r14.auth.userPermission[ctx_r14.permissions["delete"]]);
        }
      }

      function BankAccountListComponent_nb_card_0_div_15_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "table", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "thead");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](4, BankAccountListComponent_nb_card_0_div_15_th_4_Template, 3, 9, "th", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "tbody");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](6, BankAccountListComponent_nb_card_0_div_15_tr_6_Template, 21, 11, "tr", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngForOf", ctx_r4.columns);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngForOf", ctx_r4.displayRows);
        }
      }

      function BankAccountListComponent_nb_card_0_ng_template_16_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 1, "main.data_not_found"), " ");
        }
      }

      function BankAccountListComponent_nb_card_0_skr_pagination_18_Template(rf, ctx) {
        if (rf & 1) {
          var _r28 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "skr-pagination", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("pageChange", function BankAccountListComponent_nb_card_0_skr_pagination_18_Template_skr_pagination_pageChange_0_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r28);

            var ctx_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

            return ctx_r27.setPage($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("currentPage", ctx_r7.currentPage)("totalElements", ctx_r7.pageParam.total_elements)("pageSize", 50);
        }
      }

      function BankAccountListComponent_nb_card_0_div_20_Template(rf, ctx) {
        if (rf & 1) {
          var _r30 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 42);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "button", 43);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function BankAccountListComponent_nb_card_0_div_20_Template_button_click_1_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r30);

            var ctx_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

            return ctx_r29.openAdd();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "i", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](4, 1, "other.menu_admission.bank_account.list.add"), " ");
        }
      }

      function BankAccountListComponent_nb_card_0_div_25_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 44);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 1, "main.data_not_found"), " ");
        }
      }

      function BankAccountListComponent_nb_card_0_div_26_button_12_Template(rf, ctx) {
        if (rf & 1) {
          var _r36 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "button", 51);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function BankAccountListComponent_nb_card_0_div_26_button_12_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r36);

            var row_r31 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]().$implicit;

            var ctx_r34 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

            return ctx_r34.openEdit(row_r31);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](1, "i", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }
      }

      function BankAccountListComponent_nb_card_0_div_26_button_13_Template(rf, ctx) {
        if (rf & 1) {
          var _r39 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "button", 52);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("confirm", function BankAccountListComponent_nb_card_0_div_26_button_13_Template_button_confirm_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r39);

            var row_r31 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]().$implicit;

            var ctx_r37 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

            return ctx_r37["delete"](row_r31.bank_account_id);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](1, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](5, "i", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("swal", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpureFunction4"](9, _c1, _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](1, 1, "main.confirmation"), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 3, "other.menu_admission.bank_account.list.confirmation_delete"), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](3, 5, "main.cancel"), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](4, 7, "main.yes")));
        }
      }

      function BankAccountListComponent_nb_card_0_div_26_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 45);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "div", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "div", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "div", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](7, "div", 48);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](8, "span", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](10, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](11, "div", 33);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](12, BankAccountListComponent_nb_card_0_div_26_button_12_Template, 2, 0, "button", 49);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](13, BankAccountListComponent_nb_card_0_div_26_button_13_Template, 6, 14, "button", 50);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r31 = ctx.$implicit;

          var ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](row_r31.bank_name);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate2"]("", row_r31.account_number, " \xB7 ", row_r31.account_holder_name, "");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate2"]("", ctx_r10.scopeLabel(row_r31), " \xB7 ", ctx_r10.schoolsLabel(row_r31), "");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngClass", ctx_r10.getStatusClass(row_r31.is_active));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](10, 9, row_r31.is_active ? "other.menu_admission.bank_account.status.active" : "other.menu_admission.bank_account.status.inactive"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r10.auth.userPermission[ctx_r10.permissions.edit]);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r10.auth.userPermission[ctx_r10.permissions["delete"]]);
        }
      }

      function BankAccountListComponent_nb_card_0_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "nb-card", 2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "nb-card-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "div", 3, 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](4, "div", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "div", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](7, "div", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](8, BankAccountListComponent_nb_card_0_button_8_Template, 4, 3, "button", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](9, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](10, "i", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](11, "input", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](12, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](13, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](14, "skr-status-loading", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](15, BankAccountListComponent_nb_card_0_div_15_Template, 7, 2, "div", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](16, BankAccountListComponent_nb_card_0_ng_template_16_Template, 3, 3, "ng-template", null, 15, _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplateRefExtractor"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](18, BankAccountListComponent_nb_card_0_skr_pagination_18_Template, 1, 3, "skr-pagination", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](19, "div", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](20, BankAccountListComponent_nb_card_0_div_20_Template, 5, 3, "div", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](21, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](22, "i", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](23, "input", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](24, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](25, BankAccountListComponent_nb_card_0_div_25_Template, 3, 3, "div", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](26, BankAccountListComponent_nb_card_0_div_26_Template, 14, 11, "div", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵreference"](17);

          var ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r0.auth.userPermission[ctx_r0.permissions.add]);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](12, 13, "other.menu_admission.bank_account.list.search"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("formControl", ctx_r0.search);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](13, 15, "other.menu_admission.bank_account.list.search"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("show", ctx_r0.loading.page > 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r0.displayRows.length)("ngIfElse", _r5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r0.displayRows.length);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r0.auth.userPermission[ctx_r0.permissions.add]);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](24, 17, "other.menu_admission.bank_account.list.search"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("formControl", ctx_r0.search);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", !ctx_r0.displayRows.length);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngForOf", ctx_r0.displayRows);
        }
      }

      function BankAccountListComponent_div_1_div_62_p_8_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "p", 82);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 1, "other.menu_admission.bank_account.form.required_schools"), " ");
        }
      }

      function BankAccountListComponent_div_1_div_62_Template(rf, ctx) {
        if (rf & 1) {
          var _r43 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "label", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](4, "span", 65);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](5, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "skr-select-multiple-school-location", 80);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("selectedSchoolLocationIdsChange", function BankAccountListComponent_div_1_div_62_Template_skr_select_multiple_school_location_selectedSchoolLocationIdsChange_6_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r43);

            var ctx_r42 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

            return ctx_r42.onSchoolLocationIdsChange($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](7, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](8, BankAccountListComponent_div_1_div_62_p_8_Template, 3, 3, "p", 81);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r40 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](3, 5, "other.menu_admission.bank_account.form.school_locations"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("isDisabled", ctx_r40.loading.save)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](7, 7, "other.menu_admission.bank_account.form.select_schools"))("selectedSchoolLocationIds", ctx_r40.form.get("school_location_ids").value);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r40.form.get("school_location_ids").touched && ctx_r40.form.get("school_location_ids").invalid);
        }
      }

      function BankAccountListComponent_div_1_Template(rf, ctx) {
        if (rf & 1) {
          var _r45 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 53);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "div", 54);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function BankAccountListComponent_div_1_Template_div_click_1_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r45);

            var ctx_r44 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

            return ctx_r44.closeDrawer();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "aside", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "header", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](4, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "div", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](7, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](8, "h2", 58);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](9);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](10, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](11, "button", 59);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function BankAccountListComponent_div_1_Template_button_click_11_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r45);

            var ctx_r46 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

            return ctx_r46.closeDrawer();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](12, " \xD7 ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](13, "div", 60);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](14, "form", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](15, "div", 62);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](16, "div", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](17, "label", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](18);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](19, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](20, "span", 65);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](21, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](22, "ng-select", 66);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](23, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](24, "div", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](25, "label", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](26);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](27, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](28, "span", 65);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](29, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](30, "input", 67);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](31, "div", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](32, "label", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](33);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](34, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](35, "span", 65);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](36, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](37, "input", 68);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](38, "div", 69);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](39, "label", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](40);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](41, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](42, "nb-toggle", 70);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](43);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](44, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](45, "div", 62);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](46, "div", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](47, "label", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](48);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](49, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](50, "span", 65);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](51, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](52, "nb-radio-group", 71);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](53, "nb-radio", 72);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](54);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](55, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](56, "nb-radio", 73);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](57);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](58, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](59, "p", 74);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](60);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](61, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](62, BankAccountListComponent_div_1_div_62_Template, 9, 9, "div", 75);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](63, "div", 62);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](64, "div", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](65, "label", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](66);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](67, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](68, "textarea", 76);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](69, "footer", 77);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](70, "button", 78);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function BankAccountListComponent_div_1_Template_button_click_70_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r45);

            var ctx_r47 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

            return ctx_r47.closeDrawer();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](71);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](72, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](73, "button", 79);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function BankAccountListComponent_div_1_Template_button_click_73_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r45);

            var ctx_r48 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

            return ctx_r48.save();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](74);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](75, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵclassProp"]("skr-bank-account-drawer--visible", ctx_r1.drawerVisible);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](7, 29, "menu.admission.bank_account"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](10, 31, ctx_r1.editing ? "other.menu_admission.bank_account.form.edit_title" : "other.menu_admission.bank_account.form.add_title"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("disabled", ctx_r1.loading.save);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵclassProp"]("is-saving", ctx_r1.loading.save);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("formGroup", ctx_r1.form);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](19, 33, "other.menu_admission.bank_account.form.bank_name"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("items", ctx_r1.banks)("searchable", true)("clearable", true)("loading", ctx_r1.loading.banks)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](23, 35, "other.menu_admission.bank_account.form.select_bank"));

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](27, 37, "other.menu_admission.bank_account.form.account_number"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](34, 39, "other.menu_admission.bank_account.form.account_holder"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](41, 41, "other.menu_admission.bank_account.form.status"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](44, 43, ctx_r1.form.get("is_active").value ? "other.menu_admission.bank_account.status.active" : "other.menu_admission.bank_account.status.inactive"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](49, 45, "other.menu_admission.bank_account.form.scope"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](55, 47, "other.menu_admission.bank_account.scope.foundation"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](58, 49, "other.menu_admission.bank_account.scope.schools"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](61, 51, "other.menu_admission.bank_account.form.scope_hint"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r1.form.get("scope_type").value === "schools");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](67, 53, "other.menu_admission.bank_account.form.notes"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("disabled", ctx_r1.loading.save);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](72, 55, "main.cancel"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("disabled", ctx_r1.loading.save)("nbSpinner", ctx_r1.loading.save);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](75, 57, "main.save"), " ");
        }
      }

      var _BankAccountListComponent = /*#__PURE__*/function () {
        function _BankAccountListComponent(auth, admissionService, toastr, ref, translate) {
          _classCallCheck(this, _BankAccountListComponent);

          this.auth = auth;
          this.admissionService = admissionService;
          this.toastr = toastr;
          this.ref = ref;
          this.translate = translate;
          this.pageParam = new _core_data_page__WEBPACK_IMPORTED_MODULE_1__.PageParam({
            sorts: [{
              prop: 'bank_name',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_11__.SortDirection.asc
            }]
          });
          this.loading = {
            page: 0,
            save: false,
            banks: false,
            "delete": {}
          };
          this.subscription = {
            search: null,
            banks: null
          };
          this.permissions = {
            add: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_BANK_ACCOUNT_ADD,
            edit: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_BANK_ACCOUNT_EDIT,
            "delete": _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_BANK_ACCOUNT_DELETE,
            view: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_BANK_ACCOUNT_VIEW
          };
          this.rows = [];
          this.banks = _toConsumableArray(_core_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_3__.DUMMY_BANKS);
          this.currentPage = 1;
          this.columns = [{
            prop: 'bank_name',
            header: 'other.menu_admission.bank_account.list.bank_name',
            sortable: true
          }, {
            prop: 'account_number',
            header: 'other.menu_admission.bank_account.list.account_number',
            sortable: true
          }, {
            prop: 'account_holder_name',
            header: 'other.menu_admission.bank_account.list.account_holder',
            sortable: true
          }, {
            prop: 'scope_type',
            header: 'other.menu_admission.bank_account.list.scope',
            sortable: false
          }, {
            prop: 'school_location_names',
            header: 'other.menu_admission.bank_account.list.schools',
            sortable: false
          }, {
            prop: 'is_active',
            header: 'other.menu_admission.bank_account.list.status',
            sortable: false
          }, {
            prop: 'actions',
            header: 'other.menu_admission.bank_account.list.action',
            sortable: false
          }];
          this.search = new _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormControl(null);
          this.editing = false;
          this.drawerOpen = false;
          this.drawerVisible = false;
          this.openAnimFrame = null;
          this.closeTimer = null;
          this.hydratingForm = false;
          this.statusClassMap = {
            "true": 'skr-list-status-pill--active',
            "false": 'skr-list-status-pill--inactive'
          };

          this.atLeastOneSchoolValidator = function (control) {
            var value = control.value;
            return Array.isArray(value) && value.length > 0 ? null : {
              required: true
            };
          };
        }

        return _createClass(_BankAccountListComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.initForm();
            this.loadBanks();
            this.filter();
            this.setPage(1, true);
          }
        }, {
          key: "ngOnDestroy",
          value: function ngOnDestroy() {
            if (this.subscription.search) {
              this.subscription.search.unsubscribe();
            }

            if (this.subscription.banks) {
              this.subscription.banks.unsubscribe();
            }

            this.clearDrawerTimers();
            document.body.classList.remove('skr-bank-account-drawer-open');
          }
        }, {
          key: "displayRows",
          get: function get() {
            return this.rows || [];
          }
        }, {
          key: "initForm",
          value: function initForm() {
            var _this = this;

            this.form = new _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormGroup({
              bank_account_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormControl(null),
              bank_code: new _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormControl(null, [_angular_forms__WEBPACK_IMPORTED_MODULE_12__.Validators.required]),
              bank_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormControl(null, [_angular_forms__WEBPACK_IMPORTED_MODULE_12__.Validators.required]),
              account_number: new _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormControl(null, [_angular_forms__WEBPACK_IMPORTED_MODULE_12__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_12__.Validators.pattern(/^[0-9]+$/)]),
              account_holder_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormControl(null, [_angular_forms__WEBPACK_IMPORTED_MODULE_12__.Validators.required]),
              scope_type: new _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormControl('foundation', [_angular_forms__WEBPACK_IMPORTED_MODULE_12__.Validators.required]),
              school_location_ids: new _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormControl([]),
              is_active: new _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormControl(true),
              notes: new _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormControl('')
            });
            this.form.get('scope_type').valueChanges.subscribe(function (scope) {
              var control = _this.form.get('school_location_ids');

              if (scope === 'schools') {
                control.setValidators([_angular_forms__WEBPACK_IMPORTED_MODULE_12__.Validators.required, _this.atLeastOneSchoolValidator]);
              } else {
                control.clearValidators();
                control.setValue([]);
              }

              control.updateValueAndValidity();

              _this.ref.markForCheck();
            });
            this.form.get('bank_code').valueChanges.subscribe(function (bankCode) {
              if (_this.hydratingForm) {
                return;
              }

              _this.onBankCodeChange(bankCode);
            });
          }
        }, {
          key: "loadBanks",
          value: function loadBanks() {
            var _this2 = this;

            this.loading.banks = true;

            if (this.subscription.banks) {
              this.subscription.banks.unsubscribe();
            }

            this.subscription.banks = this.admissionService.bankList().subscribe(function (res) {
              _this2.loading.banks = false;

              if ((res === null || res === void 0 ? void 0 : res.status) && Array.isArray(res.data) && res.data.length) {
                _this2.banks = res.data;
              } else {
                _this2.banks = _toConsumableArray(_core_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_3__.DUMMY_BANKS);
              }

              _this2.ref.markForCheck();
            }, function () {
              _this2.loading.banks = false;
              _this2.banks = _toConsumableArray(_core_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_3__.DUMMY_BANKS);

              _this2.ref.markForCheck();
            });
          }
        }, {
          key: "onBankCodeChange",
          value: function onBankCodeChange(bankCode) {
            var bank = this.banks.find(function (b) {
              return b.bank_code === bankCode;
            });
            this.form.get('bank_name').setValue(bank ? bank.bank_name : null, {
              emitEvent: false
            });
            this.ref.markForCheck();
          }
        }, {
          key: "filter",
          value: function filter() {
            var _this3 = this;

            if (this.subscription.search) {
              this.subscription.search.unsubscribe();
            }

            this.subscription.search = this.search.valueChanges.pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_13__.debounceTime)(400)).subscribe(function () {
              _this3.setPage(1, true);
            });
          }
        }, {
          key: "getStatusClass",
          value: function getStatusClass(isActive) {
            return this.statusClassMap[String(!!isActive)] || 'skr-list-status-pill--neutral';
          }
        }, {
          key: "scopeLabel",
          value: function scopeLabel(row) {
            if (row.scope_type === 'foundation') {
              return this.translate.instant('other.menu_admission.bank_account.scope.foundation');
            }

            return this.translate.instant('other.menu_admission.bank_account.scope.schools');
          }
        }, {
          key: "schoolsLabel",
          value: function schoolsLabel(row) {
            if (row.scope_type === 'foundation') {
              return this.translate.instant('other.menu_admission.bank_account.scope.all_schools');
            }

            return (row.school_location_names || []).join(', ') || '-';
          }
        }, {
          key: "onSort",
          value: function onSort(event) {
            if (!event) {
              return;
            }

            this.pageParam.sorts = [{
              prop: event.prop,
              dir: event.dir === _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_11__.SortDirection.desc ? _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_11__.SortDirection.desc : _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_11__.SortDirection.asc
            }];
            this.setPage(1, true);
          }
        }, {
          key: "setPage",
          value: function setPage() {
            var pageNumber = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1;
            var reset = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            this.loading.page++;
            this.ref.markForCheck();
            var nextPage = reset ? 1 : pageNumber || this.currentPage || 1;
            this.currentPage = nextPage;
            this.pageParam.size = 50;
            this.pageParam.page_number = nextPage - 1;
            this.pageParam.offset = (nextPage - 1) * this.pageParam.size;
            var data = (0, _core_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_3__.listDummyBankAccounts)(this.search.value);
            var sort = this.pageParam.sorts && this.pageParam.sorts[0];

            if (sort && sort.prop) {
              data = _toConsumableArray(data).sort(function (a, b) {
                var _a, _b;

                var av = (_a = a[sort.prop]) !== null && _a !== void 0 ? _a : '';
                var bv = (_b = b[sort.prop]) !== null && _b !== void 0 ? _b : '';
                var cmp = String(av).localeCompare(String(bv), undefined, {
                  numeric: true
                });
                return sort.dir === _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_11__.SortDirection.desc ? -cmp : cmp;
              });
            }

            this.pageParam.total_elements = data.length;
            this.rows = data.slice(this.pageParam.offset, this.pageParam.offset + this.pageParam.size);
            this.loading.page = Math.max(0, this.loading.page - 1);
            this.ref.markForCheck();
          }
        }, {
          key: "onSchoolLocationIdsChange",
          value: function onSchoolLocationIdsChange(ids) {
            this.form.get('school_location_ids').setValue(ids || []);
            this.form.get('school_location_ids').markAsTouched();
            this.ref.markForCheck();
          }
        }, {
          key: "openAdd",
          value: function openAdd() {
            this.editing = false;
            this.resetForm();
            this.openDrawer();
          }
        }, {
          key: "openEdit",
          value: function openEdit(row) {
            this.editing = true;
            this.hydratingForm = true;
            this.form.reset({
              bank_account_id: row.bank_account_id,
              bank_code: row.bank_code || this.findBankCodeByName(row.bank_name),
              bank_name: row.bank_name,
              account_number: row.account_number,
              account_holder_name: row.account_holder_name,
              scope_type: row.scope_type,
              school_location_ids: _toConsumableArray(row.school_location_ids || []),
              is_active: row.is_active,
              notes: row.notes || ''
            });
            this.hydratingForm = false;
            this.openDrawer();
          }
        }, {
          key: "findBankCodeByName",
          value: function findBankCodeByName(bankName) {
            var found = this.banks.find(function (b) {
              return b.bank_name.toLowerCase() === String(bankName || '').toLowerCase();
            });
            return found ? found.bank_code : null;
          }
        }, {
          key: "resetForm",
          value: function resetForm() {
            this.hydratingForm = true;
            this.form.reset({
              bank_account_id: null,
              bank_code: null,
              bank_name: null,
              account_number: null,
              account_holder_name: null,
              scope_type: 'foundation',
              school_location_ids: [],
              is_active: true,
              notes: ''
            });
            this.hydratingForm = false;
          }
        }, {
          key: "openDrawer",
          value: function openDrawer() {
            var _this4 = this;

            this.clearDrawerTimers();
            this.drawerOpen = true;
            this.drawerVisible = false;
            document.body.classList.add('skr-bank-account-drawer-open');
            this.ref.markForCheck();
            this.openAnimFrame = requestAnimationFrame(function () {
              _this4.openAnimFrame = requestAnimationFrame(function () {
                _this4.drawerVisible = true;

                _this4.ref.markForCheck();
              });
            });
          }
        }, {
          key: "closeDrawer",
          value: function closeDrawer() {
            if (this.loading.save) {
              return;
            }

            this.hideDrawer();
          }
        }, {
          key: "hideDrawer",
          value: function hideDrawer(after) {
            var _this5 = this;

            this.clearDrawerTimers();
            this.drawerVisible = false;
            this.ref.markForCheck();
            this.closeTimer = setTimeout(function () {
              _this5.drawerOpen = false;
              document.body.classList.remove('skr-bank-account-drawer-open');

              if (after) {
                after();
              }

              _this5.ref.markForCheck();
            }, 260);
          }
        }, {
          key: "clearDrawerTimers",
          value: function clearDrawerTimers() {
            if (this.openAnimFrame != null) {
              cancelAnimationFrame(this.openAnimFrame);
              this.openAnimFrame = null;
            }

            if (this.closeTimer) {
              clearTimeout(this.closeTimer);
              this.closeTimer = null;
            }
          }
        }, {
          key: "resolveSchoolNames",
          value: function resolveSchoolNames(ids) {
            return (ids || []).map(function (id) {
              var found = _core_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_3__.DUMMY_SCHOOL_LOCATIONS.find(function (s) {
                return s.school_location_id === id;
              });

              return found && found.school_location_name || "Campus ".concat(id);
            });
          }
        }, {
          key: "save",
          value: function save() {
            var _this6 = this;

            if (this.form.invalid) {
              this.form.markAllAsTouched();
              this.toastr.warning(this.translate.instant('other.menu_admission.bank_account.form.required_fields'), _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.warning.warning);
              return;
            }

            this.loading.save = true;
            this.ref.markForCheck();
            var value = this.form.getRawValue();
            var scopeType = value.scope_type;
            var schoolIds = scopeType === 'schools' ? value.school_location_ids || [] : [];
            (0, _core_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_3__.upsertDummyBankAccount)({
              bank_account_id: value.bank_account_id || undefined,
              bank_code: value.bank_code,
              bank_name: String(value.bank_name).trim(),
              account_number: String(value.account_number).trim(),
              account_holder_name: String(value.account_holder_name).trim(),
              scope_type: scopeType,
              school_location_ids: schoolIds,
              school_location_names: this.resolveSchoolNames(schoolIds),
              is_active: !!value.is_active,
              notes: value.notes || ''
            });
            this.loading.save = false;
            this.toastr.success(this.translate.instant(this.editing ? 'other.menu_admission.bank_account.form.updated' : 'other.menu_admission.bank_account.form.created'), _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);
            this.hideDrawer(function () {
              _this6.setPage(_this6.editing ? _this6.currentPage : 1, !_this6.editing);
            });
          }
        }, {
          key: "delete",
          value: function _delete(bankAccountId) {
            this.loading["delete"][bankAccountId] = true;
            (0, _core_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_3__.deleteDummyBankAccount)(bankAccountId);
            this.loading["delete"][bankAccountId] = false;
            this.toastr.success(this.translate.instant('other.menu_admission.bank_account.form.deleted'), _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.success.success);
            this.setPage(this.currentPage);
            this.ref.markForCheck();
          }
        }]);
      }();

      _BankAccountListComponent.ɵfac = function BankAccountListComponent_Factory(t) {
        return new (t || _BankAccountListComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_4__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_5__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_10__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_15__.TranslateService));
      };

      _BankAccountListComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineComponent"]({
        type: _BankAccountListComponent,
        selectors: [["skr-bank-account-list"]],
        viewQuery: function BankAccountListComponent_Query(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵviewQuery"](_c0, 5);
          }

          if (rf & 2) {
            var _t;

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵloadQuery"]()) && (ctx.dataTable = _t.first);
          }
        },
        decls: 2,
        vars: 2,
        consts: [["class", "modern-list-page", 4, "ngIf"], ["class", "skr-bank-account-drawer", 3, "skr-bank-account-drawer--visible", 4, "ngIf"], [1, "modern-list-page"], [1, "d-none", "d-md-block"], ["dataTable", ""], [1, "skr-list-card"], [1, "skr-list-card__header"], [1, "skr-list-card__toolbar"], [1, "skr-list-card__actions"], ["type", "button", "class", "skr-list-btn skr-list-btn--primary", 3, "click", 4, "ngIf"], [1, "skr-list-search"], ["aria-hidden", "true", 1, "fas", "fa-search", "skr-list-search__icon"], ["type", "text", 1, "skr-list-search__input", 3, "formControl", "placeholder"], [3, "show"], ["class", "skr-list-table-scroll", 4, "ngIf", "ngIfElse"], ["emptyBankAccountList", ""], [3, "currentPage", "totalElements", "pageSize", "pageChange", 4, "ngIf"], [1, "d-md-none"], ["class", "mb-3", 4, "ngIf"], [1, "skr-list-search", "mb-3"], ["class", "text-center text-muted py-4", 4, "ngIf"], ["class", "skr-list-mobile-card mb-3", 4, "ngFor", "ngForOf"], ["type", "button", 1, "skr-list-btn", "skr-list-btn--primary", 3, "click"], ["aria-hidden", "true", 1, "fas", "fa-plus", "skr-list-btn__icon"], [1, "skr-list-table-scroll"], [1, "skr-list-table"], [3, "skrSortableColumn", "pageParam", "is-sortable", "skr-list-table__action-col", "sort", 4, "ngFor", "ngForOf"], [4, "ngFor", "ngForOf"], [3, "skrSortableColumn", "pageParam", "sort"], [1, "skr-list-cell-title"], [1, "school-location-names"], [1, "skr-list-status-pill", 3, "ngClass"], [1, "skr-list-table__action-col"], [1, "skr-list-action-group"], ["type", "button", "class", "skr-list-icon-btn skr-list-icon-btn--warning", 3, "title", "click", 4, "ngIf"], ["type", "button", "class", "skr-list-icon-btn skr-list-icon-btn--danger", 3, "title", "swal", "confirm", 4, "ngIf"], ["type", "button", 1, "skr-list-icon-btn", "skr-list-icon-btn--warning", 3, "title", "click"], ["aria-hidden", "true", 1, "fas", "fa-pen"], ["type", "button", 1, "skr-list-icon-btn", "skr-list-icon-btn--danger", 3, "title", "swal", "confirm"], ["aria-hidden", "true", 1, "fas", "fa-trash"], [1, "skr-list-empty", "text-center", "text-muted", "py-4"], [3, "currentPage", "totalElements", "pageSize", "pageChange"], [1, "mb-3"], ["type", "button", 1, "skr-list-btn", "skr-list-btn--primary", "w-100", 3, "click"], [1, "text-center", "text-muted", "py-4"], [1, "skr-list-mobile-card", "mb-3"], [1, "text-muted", "small"], [1, "mt-1"], [1, "mt-2", "d-flex", "justify-content-between", "align-items-center"], ["type", "button", "class", "skr-list-icon-btn skr-list-icon-btn--warning", 3, "click", 4, "ngIf"], ["type", "button", "class", "skr-list-icon-btn skr-list-icon-btn--danger", 3, "swal", "confirm", 4, "ngIf"], ["type", "button", 1, "skr-list-icon-btn", "skr-list-icon-btn--warning", 3, "click"], ["type", "button", 1, "skr-list-icon-btn", "skr-list-icon-btn--danger", 3, "swal", "confirm"], [1, "skr-bank-account-drawer"], [1, "skr-bank-account-drawer__backdrop", 3, "click"], ["role", "dialog", "aria-modal", "true", 1, "skr-bank-account-drawer__panel"], [1, "skr-bank-account-drawer__header"], [1, "skr-bank-account-drawer__eyebrow"], [1, "skr-bank-account-drawer__title"], ["type", "button", "aria-label", "Close", 1, "skr-bank-account-drawer__close", 3, "disabled", "click"], [1, "skr-bank-account-drawer__body"], ["autocomplete", "off", 1, "skr-bank-account-form", 3, "formGroup"], [1, "skr-bank-account-form__card"], [1, "skr-bank-account-form__field"], [1, "skr-bank-account-form__label"], [1, "req"], ["formControlName", "bank_code", "bindLabel", "bank_name", "bindValue", "bank_code", "appendTo", "body", 3, "items", "searchable", "clearable", "loading", "placeholder"], ["nbInput", "", "fullWidth", "", "type", "text", "formControlName", "account_number", "inputmode", "numeric"], ["nbInput", "", "fullWidth", "", "type", "text", "formControlName", "account_holder_name"], [1, "skr-bank-account-form__field", "skr-bank-account-form__field--row"], ["formControlName", "is_active", "status", "success"], ["formControlName", "scope_type", 1, "skr-bank-account-form__radios"], ["value", "foundation"], ["value", "schools"], [1, "skr-bank-account-form__hint"], ["class", "skr-bank-account-form__field", 4, "ngIf"], ["nbInput", "", "fullWidth", "", "rows", "3", "formControlName", "notes"], [1, "skr-bank-account-drawer__footer"], ["type", "button", 1, "skr-bank-account-drawer__btn", "skr-bank-account-drawer__btn--ghost", 3, "disabled", "click"], ["type", "button", 1, "skr-bank-account-drawer__btn", "skr-bank-account-drawer__btn--primary", 3, "disabled", "nbSpinner", "click"], [3, "isDisabled", "placeholder", "selectedSchoolLocationIds", "selectedSchoolLocationIdsChange"], ["class", "skr-bank-account-form__error", 4, "ngIf"], [1, "skr-bank-account-form__error"]],
        template: function BankAccountListComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](0, BankAccountListComponent_nb_card_0_Template, 27, 19, "nb-card", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](1, BankAccountListComponent_div_1_Template, 76, 59, "div", 1);
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx.auth.userPermission[ctx.permissions.view]);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);

            _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx.drawerOpen);
          }
        },
        directives: [_angular_common__WEBPACK_IMPORTED_MODULE_16__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_12__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_12__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormControlDirective, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_6__.StatusLoadingComponent, _angular_common__WEBPACK_IMPORTED_MODULE_16__.NgForOf, _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_7__.SortableColumnDirective, _angular_common__WEBPACK_IMPORTED_MODULE_16__.NgClass, _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_17__.SwalDirective, _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_8__.PaginationComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_12__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_12__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormGroupDirective, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_18__.NgSelectComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormControlName, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbInputDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbToggleComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbRadioGroupComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbRadioComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_14__.NbSpinnerDirective, _core_components_select_multiple_school_location_select_multiple_school_location_component__WEBPACK_IMPORTED_MODULE_9__.SelectMultipleSchoolLocationComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_15__.TranslatePipe],
        styles: [".school-location-names[_ngcontent-%COMP%] {\n  white-space: normal;\n  word-break: break-word;\n}\n\n.skr-list-mobile-card[_ngcontent-%COMP%] {\n  border: 1px solid #e4e9f2;\n  border-radius: 8px;\n  padding: 12px 14px;\n  background: #fff;\n}\n\n\n\n.skr-bank-account-drawer[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 1050;\n  pointer-events: none;\n}\n\n.skr-bank-account-drawer--visible[_ngcontent-%COMP%] {\n  pointer-events: auto;\n}\n\n.skr-bank-account-drawer--visible[_ngcontent-%COMP%]   .skr-bank-account-drawer__backdrop[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n\n.skr-bank-account-drawer--visible[_ngcontent-%COMP%]   .skr-bank-account-drawer__panel[_ngcontent-%COMP%] {\n  transform: translateX(0);\n}\n\n.skr-bank-account-drawer__backdrop[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  background: rgba(15, 23, 42, 0.42);\n  opacity: 0;\n  transition: opacity 0.22s ease;\n}\n\n.skr-bank-account-drawer__panel[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  right: 0;\n  display: flex;\n  flex-direction: column;\n  width: min(460px, 100vw);\n  height: 100%;\n  background: #f4f7fb;\n  box-shadow: -12px 0 40px rgba(15, 23, 42, 0.18);\n  transform: translateX(100%);\n  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.28s ease;\n}\n\n.skr-bank-account-drawer__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  grid-gap: 1rem;\n  gap: 1rem;\n  flex-shrink: 0;\n  padding: 1.1rem 1.15rem 0.95rem;\n  background: #fff;\n  border-bottom: 1px solid #e8edf3;\n}\n\n.skr-bank-account-drawer__eyebrow[_ngcontent-%COMP%] {\n  margin-bottom: 0.15rem;\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  color: #64748b;\n}\n\n.skr-bank-account-drawer__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.05rem;\n  font-weight: 700;\n  letter-spacing: -0.01em;\n  color: #0f172a;\n  line-height: 1.25;\n}\n\n.skr-bank-account-drawer__close[_ngcontent-%COMP%] {\n  width: 2rem;\n  height: 2rem;\n  border: 0;\n  border-radius: 8px;\n  background: #f1f5f9;\n  color: #475569;\n  font-size: 1.35rem;\n  line-height: 1;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n\n.skr-bank-account-drawer__close[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #e2e8f0;\n  color: #0f172a;\n}\n\n.skr-bank-account-drawer__close[_ngcontent-%COMP%]:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n\n.skr-bank-account-drawer__body[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow: auto;\n  padding: 1rem 1.05rem 1.25rem;\n  -webkit-overflow-scrolling: touch;\n}\n\n.skr-bank-account-drawer__body.is-saving[_ngcontent-%COMP%] {\n  pointer-events: none;\n  opacity: 0.72;\n}\n\n.skr-bank-account-drawer__footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  grid-gap: 0.65rem;\n  gap: 0.65rem;\n  flex-shrink: 0;\n  padding: 0.85rem 1.05rem;\n  background: #fff;\n  border-top: 1px solid #e8edf3;\n}\n\n.skr-bank-account-drawer__btn[_ngcontent-%COMP%] {\n  min-width: 96px;\n  height: 2.35rem;\n  padding: 0 1rem;\n  border-radius: 8px;\n  border: 1px solid transparent;\n  font-size: 0.875rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;\n}\n\n.skr-bank-account-drawer__btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n\n.skr-bank-account-drawer__btn--ghost[_ngcontent-%COMP%] {\n  background: #fff;\n  border-color: #d7dee8;\n  color: #334155;\n}\n\n.skr-bank-account-drawer__btn--ghost[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #f8fafc;\n}\n\n.skr-bank-account-drawer__btn--primary[_ngcontent-%COMP%] {\n  background: #3366ff;\n  border-color: #3366ff;\n  color: #fff;\n}\n\n.skr-bank-account-drawer__btn--primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #274bdb;\n  border-color: #274bdb;\n}\n\n\n\n.skr-bank-account-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  grid-gap: 0.85rem;\n  gap: 0.85rem;\n}\n\n.skr-bank-account-form__card[_ngcontent-%COMP%] {\n  background: #fff;\n  border: 1px solid #e8edf3;\n  border-radius: 12px;\n  padding: 0.95rem 1rem;\n}\n\n.skr-bank-account-form__field[_ngcontent-%COMP%]    + .skr-bank-account-form__field[_ngcontent-%COMP%] {\n  margin-top: 0.9rem;\n}\n\n.skr-bank-account-form__field--row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  grid-gap: 0.75rem;\n  gap: 0.75rem;\n}\n\n.skr-bank-account-form__field--row[_ngcontent-%COMP%]   .skr-bank-account-form__label[_ngcontent-%COMP%] {\n  margin-bottom: 0;\n}\n\n.skr-bank-account-form__label[_ngcontent-%COMP%] {\n  display: block;\n  margin: 0 0 0.4rem;\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: #334155;\n}\n\n.skr-bank-account-form__label[_ngcontent-%COMP%]   .req[_ngcontent-%COMP%] {\n  color: #e11d48;\n  margin-left: 0.15rem;\n}\n\n.skr-bank-account-form__hint[_ngcontent-%COMP%] {\n  margin: 0.55rem 0 0;\n  font-size: 0.75rem;\n  line-height: 1.4;\n  color: #64748b;\n}\n\n.skr-bank-account-form__error[_ngcontent-%COMP%] {\n  margin: 0.4rem 0 0;\n  font-size: 0.75rem;\n  color: #e11d48;\n}\n\n.skr-bank-account-form__radios[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  grid-gap: 0.35rem;\n  gap: 0.35rem;\n}\n\n@media (max-width: 480px) {\n  .skr-bank-account-drawer__panel[_ngcontent-%COMP%] {\n    width: 100vw;\n  }\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    69421:
    /*!*****************************************************************************!*\
      !*** ./src/app/pages/admission/bank-account/bank-account-routing.module.ts ***!
      \*****************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "BankAccountRoutingModule": function BankAccountRoutingModule() {
          return (
            /* binding */
            _BankAccountRoutingModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _bank_account_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./bank-account.component */
      31331);
      /* harmony import */


      var _bank_account_list_bank_account_list_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ./bank-account-list/bank-account-list.component */
      12142);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var routes = [{
        path: '',
        component: _bank_account_component__WEBPACK_IMPORTED_MODULE_0__.BankAccountComponent,
        children: [{
          path: '',
          component: _bank_account_list_bank_account_list_component__WEBPACK_IMPORTED_MODULE_1__.BankAccountListComponent,
          data: {
            breadcrumb: {
              label: 'menu.admission.bank_account',
              info: 'briefcase-outline'
            }
          }
        }]
      }];

      var _BankAccountRoutingModule = /*#__PURE__*/_createClass(function _BankAccountRoutingModule() {
        _classCallCheck(this, _BankAccountRoutingModule);
      });

      _BankAccountRoutingModule.ɵfac = function BankAccountRoutingModule_Factory(t) {
        return new (t || _BankAccountRoutingModule)();
      };

      _BankAccountRoutingModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineNgModule"]({
        type: _BankAccountRoutingModule
      });
      _BankAccountRoutingModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
        imports: [[_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)], _angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsetNgModuleScope"](_BankAccountRoutingModule, {
          imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
          exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
        });
      })();
      /***/

    },

    /***/
    31331:
    /*!************************************************************************!*\
      !*** ./src/app/pages/admission/bank-account/bank-account.component.ts ***!
      \************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "BankAccountComponent": function BankAccountComponent() {
          return (
            /* binding */
            _BankAccountComponent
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

      var _BankAccountComponent = /*#__PURE__*/_createClass(function _BankAccountComponent() {
        _classCallCheck(this, _BankAccountComponent);
      });

      _BankAccountComponent.ɵfac = function BankAccountComponent_Factory(t) {
        return new (t || _BankAccountComponent)();
      };

      _BankAccountComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
        type: _BankAccountComponent,
        selectors: [["skr-bank-account"]],
        decls: 1,
        vars: 0,
        template: function BankAccountComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "router-outlet");
          }
        },
        directives: [_angular_router__WEBPACK_IMPORTED_MODULE_1__.RouterOutlet],
        encapsulation: 2,
        changeDetection: 0
      });
      /***/
    },

    /***/
    26020:
    /*!*********************************************************************!*\
      !*** ./src/app/pages/admission/bank-account/bank-account.module.ts ***!
      \*********************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "BankAccountModule": function BankAccountModule() {
          return (
            /* binding */
            _BankAccountModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _core_components_select_multiple_school_location_select_multiple_school_location_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../@core/components/select-multiple-school-location/select-multiple-school-location.module */
      96274);
      /* harmony import */


      var _theme_theme_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../../@theme/theme.module */
      1230);
      /* harmony import */


      var _admission_shared_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../admission-shared.module */
      28483);
      /* harmony import */


      var _bank_account_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ./bank-account.component */
      31331);
      /* harmony import */


      var _bank_account_list_bank_account_list_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ./bank-account-list/bank-account-list.component */
      12142);
      /* harmony import */


      var _bank_account_routing_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ./bank-account-routing.module */
      69421);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var _BankAccountModule = /*#__PURE__*/_createClass(function _BankAccountModule() {
        _classCallCheck(this, _BankAccountModule);
      });

      _BankAccountModule.ɵfac = function BankAccountModule_Factory(t) {
        return new (t || _BankAccountModule)();
      };

      _BankAccountModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineNgModule"]({
        type: _BankAccountModule
      });
      _BankAccountModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineInjector"]({
        imports: [[_bank_account_routing_module__WEBPACK_IMPORTED_MODULE_5__.BankAccountRoutingModule, _admission_shared_module__WEBPACK_IMPORTED_MODULE_2__.AdmissionSharedModule, _theme_theme_module__WEBPACK_IMPORTED_MODULE_1__.ThemeModule, _core_components_select_multiple_school_location_select_multiple_school_location_module__WEBPACK_IMPORTED_MODULE_0__.SelectMultipleSchoolLocationModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbRadioModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbToggleModule]]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsetNgModuleScope"](_BankAccountModule, {
          declarations: [_bank_account_component__WEBPACK_IMPORTED_MODULE_3__.BankAccountComponent, _bank_account_list_bank_account_list_component__WEBPACK_IMPORTED_MODULE_4__.BankAccountListComponent],
          imports: [_bank_account_routing_module__WEBPACK_IMPORTED_MODULE_5__.BankAccountRoutingModule, _admission_shared_module__WEBPACK_IMPORTED_MODULE_2__.AdmissionSharedModule, _theme_theme_module__WEBPACK_IMPORTED_MODULE_1__.ThemeModule, _core_components_select_multiple_school_location_select_multiple_school_location_module__WEBPACK_IMPORTED_MODULE_0__.SelectMultipleSchoolLocationModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbRadioModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbToggleModule]
        });
      })();
      /***/

    }
  }]);
})();