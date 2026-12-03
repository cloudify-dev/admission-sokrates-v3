(function () {
  function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }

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

  (self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["common"], {
    /***/
    92351:
    /*!*************************************************************************!*\
      !*** ./node_modules/@revolist/revogrid/dist/esm/edit.utils-3ZbhQCv_.js ***!
      \*************************************************************************/

    /***/
    function _(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "a": function a() {
          return (
            /* binding */
            isCtrlKey
          );
        },

        /* harmony export */
        "b": function b() {
          return (
            /* binding */
            isCtrlMetaKey
          );
        },

        /* harmony export */
        "c": function c() {
          return (
            /* binding */
            isClear
          );
        },

        /* harmony export */
        "d": function d() {
          return (
            /* binding */
            isTab
          );
        },

        /* harmony export */
        "e": function e() {
          return (
            /* binding */
            isTabKeyValue
          );
        },

        /* harmony export */
        "f": function f() {
          return (
            /* binding */
            isEnterKeyValue
          );
        },

        /* harmony export */
        "g": function g() {
          return (
            /* binding */
            isCut
          );
        },

        /* harmony export */
        "h": function h() {
          return (
            /* binding */
            isCopy
          );
        },

        /* harmony export */
        "i": function i() {
          return (
            /* binding */
            isMetaKey
          );
        },

        /* harmony export */
        "j": function j() {
          return (
            /* binding */
            isPaste
          );
        },

        /* harmony export */
        "k": function k() {
          return (
            /* binding */
            isAll
          );
        },

        /* harmony export */
        "l": function l() {
          return (
            /* binding */
            isShortcutModifier
          );
        },

        /* harmony export */
        "m": function m() {
          return (
            /* binding */
            isEditInput
          );
        },

        /* harmony export */
        "n": function n() {
          return (
            /* binding */
            isEditorCtrConstructible
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./dimension.helpers-Cln9sALu.js */
      80917);
      /*!
       * Built by Revolist OU ❤️
       */


      function isMetaKey(code) {
        var keys = [_dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.ARROW_DOWN, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.ARROW_UP, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.ARROW_LEFT, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.ARROW_RIGHT, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.HOME, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.END, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.DELETE, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.BACKSPACE, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.F1, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.F2, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.F3, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.F4, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.F5, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.F6, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.F7, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.F8, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.F9, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.F10, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.F11, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.F12, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.TAB, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.PAGE_DOWN, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.PAGE_UP, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.ENTER, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.ESCAPE, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.SHIFT, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.CAPS_LOCK, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.ALT];
        return keys.indexOf(code) !== -1;
      } // navigator.platform


      function isCtrlKey(code, platform) {
        if (platform.includes(_dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.Q.mac)) {
          return [_dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.COMMAND_LEFT, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.COMMAND_RIGHT, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.COMMAND_FIREFOX].includes(code);
        }

        return code === _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.CONTROL;
      }

      function isCtrlMetaKey(code) {
        return [_dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.CONTROL, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.COMMAND_LEFT, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.COMMAND_RIGHT, _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.P.COMMAND_FIREFOX].includes(code);
      }

      function isClear(code) {
        return _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.J.BACKSPACE === code || _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.J.DELETE === code;
      }

      function isTab(code) {
        return _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.J.TAB === code;
      }

      function isTabKeyValue(key) {
        return _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.K.TAB === key;
      }

      function isEnterKeyValue(key) {
        return _dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.K.ENTER === key;
      }

      function isCut(event) {
        return event.ctrlKey && event.code === 'KeyX' || // Ctrl + X on Windows
        event.metaKey && event.code === 'KeyX'; // Cmd + X on Mac
      }

      function isCopy(event) {
        return event.ctrlKey && event.code === 'KeyC' || // Ctrl + C on Windows
        event.metaKey && event.code === 'KeyC'; // Cmd + C on Mac
      }

      function isPaste(event) {
        return event.ctrlKey && event.code === 'KeyV' || // Ctrl + V on Windows
        event.metaKey && event.code === 'KeyV'; // Cmd + V on Mac
      }

      function isAll(event) {
        return event.ctrlKey && event.code === 'KeyA' || // Ctrl + A on Windows
        event.metaKey && event.code === 'KeyA'; // Cmd + A on Mac
      }
      /**
       * Returns true when a keyboard event represents a shortcut modifier that
       * should not start cell editing from printable `event.key` input.
       *
       * AltGr is intentionally excluded because many Windows/Linux layouts expose
       * printable AltGr characters as Ctrl+Alt key events.
       */


      function isShortcutModifier(event) {
        var _a;

        if ((_a = event.getModifierState) === null || _a === void 0 ? void 0 : _a.call(event, 'AltGraph')) {
          return false;
        }

        if (event.ctrlKey && event.altKey && !event.metaKey && event.key.length === 1) {
          return false;
        }

        return event.ctrlKey || event.metaKey;
      } // is edit input


      function isEditInput(el) {
        return !!(el === null || el === void 0 ? void 0 : el.closest(".".concat(_dimension_helpers_Cln9sALu_js__WEBPACK_IMPORTED_MODULE_0__.E)));
      } // Type guard for EditorCtrConstructible


      function isEditorCtrConstructible(editor) {
        return typeof editor === 'function' && typeof editor.prototype === 'object';
      }
      /***/

    },

    /***/
    94965:
    /*!*************************************************************************************!*\
      !*** ./src/app/@core/components/select-custom-form/select-custom-form.component.ts ***!
      \*************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "SelectCustomFormComponent": function SelectCustomFormComponent() {
          return (
            /* binding */
            _SelectCustomFormComponent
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


      var _api_admission_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../api/admission.service */
      78891);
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

      var _SelectCustomFormComponent = /*#__PURE__*/function () {
        function _SelectCustomFormComponent(admissionService, toastr, ref) {
          _classCallCheck(this, _SelectCustomFormComponent);

          this.admissionService = admissionService;
          this.toastr = toastr;
          this.ref = ref;
          this.placeholder = 'Custom Registration Form';
          this.formId = null;
          this.schoolLocationId = null;
          this.schoolLocationIds = null;
          this.isMultiple = false;
          this.isDisabled = false;
          this.customFormChanged = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
          this.loading = false;
          this.subscriber = null;
          this.initialized = false;
          this.items = [];
          this.item = null;
          this.error = null;
        }

        return _createClass(_SelectCustomFormComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.initialized = true;
            this.getCustomForms(true);
          }
        }, {
          key: "onChangeCustomForm",
          value: function onChangeCustomForm(selectedItem) {
            if (selectedItem === null || selectedItem === undefined || selectedItem === '') {
              this.item = null;
              this.customFormChanged.emit(null);
              this.ref.detectChanges();
              return;
            }

            this.item = selectedItem ? +selectedItem.custom_registration_form_id : null;
            this.customFormChanged.emit(selectedItem || null);
            this.ref.detectChanges();
          }
        }, {
          key: "getCustomForms",
          value: function getCustomForms() {
            var _this = this;

            var emitSelection = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;

            if (this.isDisabled) {
              return;
            }

            if (this.subscriber) {
              this.subscriber.unsubscribe();
            }

            this.loading = true;
            var params = {
              size: 9999,
              offset: 0,
              sorts: '[]',
              search: null
            };

            if (this.schoolLocationIds) {
              params.school_location_ids = this.schoolLocationIds;
            } else if (this.schoolLocationId) {
              params.school_location_id = this.schoolLocationId;
            }

            this.subscriber = this.admissionService.customFormList(params).subscribe(function (res) {
              if (res.status) {
                _this.items = [{
                  custom_registration_form_name: 'Default Form',
                  custom_registration_form_id: -1
                }].concat(_toConsumableArray(res.data));

                _this.syncSelectedFormId();

                if (emitSelection) {
                  _this.emitSelectedForm();
                }
              } else {
                _this.toastr.danger(res.message, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              }

              _this.loading = false;

              _this.ref.detectChanges();
            }, function (err) {
              _this.loading = false;

              _this.toastr.danger(_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this.ref.detectChanges();
            });
          }
        }, {
          key: "ngOnChanges",
          value: function ngOnChanges(changes) {
            if (!this.initialized) {
              return;
            }

            if (changes.isDisabled || changes.schoolLocationId || changes.schoolLocationIds) {
              this.getCustomForms(true);
              return;
            }

            if (changes.formId) {
              if (this.items.length) {
                this.syncSelectedFormId();
              } else {
                this.getCustomForms();
              }
            }
          }
        }, {
          key: "syncSelectedFormId",
          value: function syncSelectedFormId() {
            var hasFormId = this.formId !== null && this.formId !== undefined && this.formId !== '';
            var selectedId = hasFormId ? this.formId : -1;
            var selectedItem = this.items.find(function (customForm) {
              return +customForm.custom_registration_form_id === +selectedId;
            });
            this.item = selectedItem ? selectedItem.custom_registration_form_id : null;
            this.ref.detectChanges();
          }
        }, {
          key: "emitSelectedForm",
          value: function emitSelectedForm() {
            var _this2 = this;

            if (this.item === null || this.item === undefined || this.item === '') {
              this.customFormChanged.emit(null);
              return;
            }

            var selectedItem = this.items.find(function (customForm) {
              return +customForm.custom_registration_form_id === +_this2.item;
            });
            this.customFormChanged.emit(selectedItem || null);
          }
        }]);
      }();

      _SelectCustomFormComponent.ɵfac = function SelectCustomFormComponent_Factory(t) {
        return new (t || _SelectCustomFormComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_api_admission_service__WEBPACK_IMPORTED_MODULE_1__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_2__.ChangeDetectorRef));
      };

      _SelectCustomFormComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
        type: _SelectCustomFormComponent,
        selectors: [["skr-select-custom-form"]],
        inputs: {
          placeholder: "placeholder",
          formId: "formId",
          schoolLocationId: "schoolLocationId",
          schoolLocationIds: "schoolLocationIds",
          isMultiple: "isMultiple",
          isDisabled: "isDisabled"
        },
        outputs: {
          customFormChanged: "customFormChanged"
        },
        features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵNgOnChangesFeature"]],
        decls: 1,
        vars: 6,
        consts: [["bindLabel", "custom_registration_form_name", "bindValue", "custom_registration_form_id", 3, "ngModel", "disabled", "items", "loading", "multiple", "placeholder", "change", "ngModelChange"]],
        template: function SelectCustomFormComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ng-select", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("change", function SelectCustomFormComponent_Template_ng_select_change_0_listener($event) {
              return ctx.onChangeCustomForm($event);
            })("ngModelChange", function SelectCustomFormComponent_Template_ng_select_ngModelChange_0_listener($event) {
              return ctx.item = $event;
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx.item)("disabled", ctx.isDisabled)("items", ctx.items)("loading", ctx.loading)("multiple", ctx.isMultiple)("placeholder", ctx.placeholder);
          }
        },
        directives: [_ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__.NgSelectComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgModel],
        styles: [".ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    36218:
    /*!**********************************************************************************!*\
      !*** ./src/app/@core/components/select-custom-form/select-custom-form.module.ts ***!
      \**********************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "SelectCustomFormModule": function SelectCustomFormModule() {
          return (
            /* binding */
            _SelectCustomFormModule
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


      var _select_custom_form_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./select-custom-form.component */
      94965);
      /* harmony import */


      var _api_finance_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../api/finance.service */
      27735);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var _SelectCustomFormModule = /*#__PURE__*/_createClass(function _SelectCustomFormModule() {
        _classCallCheck(this, _SelectCustomFormModule);
      });

      _SelectCustomFormModule.ɵfac = function SelectCustomFormModule_Factory(t) {
        return new (t || _SelectCustomFormModule)();
      };

      _SelectCustomFormModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineNgModule"]({
        type: _SelectCustomFormModule
      });
      _SelectCustomFormModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
        providers: [_api_finance_service__WEBPACK_IMPORTED_MODULE_1__.FinanceService],
        imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__.NgSelectModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule]]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsetNgModuleScope"](_SelectCustomFormModule, {
          declarations: [_select_custom_form_component__WEBPACK_IMPORTED_MODULE_0__.SelectCustomFormComponent],
          imports: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_4__.NgSelectModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslateModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule],
          exports: [_select_custom_form_component__WEBPACK_IMPORTED_MODULE_0__.SelectCustomFormComponent]
        });
      })();
      /***/

    },

    /***/
    68049:
    /*!**********************************************!*\
      !*** ./src/app/@core/utils/scroll-layout.ts ***!
      \**********************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "scrollLayoutToTop": function scrollLayoutToTop() {
          return (
            /* binding */
            _scrollLayoutToTop
          );
        },

        /* harmony export */
        "scrollLayoutToElement": function scrollLayoutToElement() {
          return (
            /* binding */
            _scrollLayoutToElement
          );
        }
        /* harmony export */

      });

      var LAYOUT_SCROLL_SELECTORS = ['nb-layout-column', '.scrollable-container', 'nb-layout .layout-container', '.main-container .scrollable'];

      function findLayoutScroller(from) {
        if (typeof document === 'undefined') {
          return null;
        }

        if (from) {
          var node = from;

          while (node) {
            var style = window.getComputedStyle(node);
            var overflowY = style.overflowY;

            if ((overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') && node.scrollHeight > node.clientHeight + 1) {
              return node;
            }

            node = node.parentElement;
          }
        }

        var _iterator = _createForOfIteratorHelper(LAYOUT_SCROLL_SELECTORS),
            _step;

        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var selector = _step.value;
            var el = document.querySelector(selector);

            if (el && el.scrollHeight > el.clientHeight + 1) {
              return el;
            }
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }

        return null;
      }
      /**
       * Reset the main content scroll position without yanking the fixed header.
       *
       * `Element.scrollIntoView()` walks ancestor scrollers (including the window)
       * and makes the fixed Nebular header appear to "auto-scroll" on every menu change.
       */


      function _scrollLayoutToTop() {
        if (typeof document === 'undefined') {
          return;
        }

        var _iterator2 = _createForOfIteratorHelper(LAYOUT_SCROLL_SELECTORS),
            _step2;

        try {
          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
            var selector = _step2.value;
            var el = document.querySelector(selector);

            if (el && typeof el.scrollTop === 'number' && el.scrollTop !== 0) {
              el.scrollTop = 0;
            }
          }
        } catch (err) {
          _iterator2.e(err);
        } finally {
          _iterator2.f();
        }

        if (typeof window !== 'undefined' && (window.scrollY || window.pageYOffset)) {
          window.scrollTo(0, 0);
        }

        if (document.scrollingElement && document.scrollingElement.scrollTop) {
          document.scrollingElement.scrollTop = 0;
        }
      }
      /** Scroll layout so `el` sits near the vertical center of the main scroller. */


      function _scrollLayoutToElement(el) {
        var behavior = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'smooth';

        if (!el || typeof document === 'undefined') {
          return;
        }

        var scroller = findLayoutScroller(el);

        if (!scroller) {
          el.scrollIntoView({
            block: 'center',
            inline: 'nearest',
            behavior: behavior
          });
          return;
        }

        var scrollerRect = scroller.getBoundingClientRect();
        var elRect = el.getBoundingClientRect();
        var delta = elRect.top - scrollerRect.top - scrollerRect.height / 2 + elRect.height / 2;
        var top = Math.max(0, scroller.scrollTop + delta);

        if (typeof scroller.scrollTo === 'function') {
          scroller.scrollTo({
            top: top,
            behavior: behavior
          });
        } else {
          scroller.scrollTop = top;
        }
      }
      /***/

    }
  }]);
})();