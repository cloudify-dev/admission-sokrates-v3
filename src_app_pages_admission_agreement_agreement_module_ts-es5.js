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

  function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }

  function _possibleConstructorReturn(t, e) { if (e && ("object" == typeof e || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }

  function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }

  function _get() { return _get = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function (e, t, r) { var p = _superPropBase(e, t); if (p) { var n = Object.getOwnPropertyDescriptor(p, t); return n.get ? n.get.call(arguments.length < 3 ? e : r) : n.value; } }, _get.apply(null, arguments); }

  function _superPropBase(t, o) { for (; !{}.hasOwnProperty.call(t, o) && null !== (t = _getPrototypeOf(t));); return t; }

  function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }

  function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }

  function _construct(t, e, r) { if (_isNativeReflectConstruct()) return Reflect.construct.apply(null, arguments); var o = [null]; o.push.apply(o, e); var p = new (t.bind.apply(t, o))(); return r && _setPrototypeOf(p, r.prototype), p; }

  function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }

  function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }

  (self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["src_app_pages_admission_agreement_agreement_module_ts"], {
    /***/
    13913:
    /*!******************************************************!*\
      !*** ./node_modules/sweetalert2/dist/sweetalert2.js ***!
      \******************************************************/

    /***/
    function _(module) {
      /*!
      * sweetalert2 v11.1.9
      * Released under the MIT License.
      */
      (function (global, factory) {
        true ? module.exports = factory() : 0;
      })(this, function () {
        'use strict';

        var DismissReason = Object.freeze({
          cancel: 'cancel',
          backdrop: 'backdrop',
          close: 'close',
          esc: 'esc',
          timer: 'timer'
        });
        var consolePrefix = 'SweetAlert2:';
        /**
         * Filter the unique values into a new array
         * @param arr
         */

        var uniqueArray = function uniqueArray(arr) {
          var result = [];

          for (var i = 0; i < arr.length; i++) {
            if (result.indexOf(arr[i]) === -1) {
              result.push(arr[i]);
            }
          }

          return result;
        };
        /**
         * Capitalize the first letter of a string
         * @param str
         */


        var capitalizeFirstLetter = function capitalizeFirstLetter(str) {
          return str.charAt(0).toUpperCase() + str.slice(1);
        };
        /**
         * Convert NodeList to Array
         * @param nodeList
         */


        var toArray = function toArray(nodeList) {
          return Array.prototype.slice.call(nodeList);
        };
        /**
         * Standardise console warnings
         * @param message
         */


        var warn = function warn(message) {
          console.warn("".concat(consolePrefix, " ").concat(typeof message === 'object' ? message.join(' ') : message));
        };
        /**
         * Standardise console errors
         * @param message
         */


        var error = function error(message) {
          console.error("".concat(consolePrefix, " ").concat(message));
        };
        /**
         * Private global state for `warnOnce`
         * @type {Array}
         * @private
         */


        var previousWarnOnceMessages = [];
        /**
         * Show a console warning, but only if it hasn't already been shown
         * @param message
         */

        var warnOnce = function warnOnce(message) {
          if (!previousWarnOnceMessages.includes(message)) {
            previousWarnOnceMessages.push(message);
            warn(message);
          }
        };
        /**
         * Show a one-time console warning about deprecated params/methods
         */


        var warnAboutDeprecation = function warnAboutDeprecation(deprecatedParam, useInstead) {
          warnOnce("\"".concat(deprecatedParam, "\" is deprecated and will be removed in the next major release. Please use \"").concat(useInstead, "\" instead."));
        };
        /**
         * If `arg` is a function, call it (with no arguments or context) and return the result.
         * Otherwise, just pass the value through
         * @param arg
         */


        var callIfFunction = function callIfFunction(arg) {
          return typeof arg === 'function' ? arg() : arg;
        };

        var hasToPromiseFn = function hasToPromiseFn(arg) {
          return arg && typeof arg.toPromise === 'function';
        };

        var asPromise = function asPromise(arg) {
          return hasToPromiseFn(arg) ? arg.toPromise() : Promise.resolve(arg);
        };

        var isPromise = function isPromise(arg) {
          return arg && Promise.resolve(arg) === arg;
        };

        var isJqueryElement = function isJqueryElement(elem) {
          return typeof elem === 'object' && elem.jquery;
        };

        var isElement = function isElement(elem) {
          return elem instanceof Element || isJqueryElement(elem);
        };

        var argsToParams = function argsToParams(args) {
          var params = {};

          if (typeof args[0] === 'object' && !isElement(args[0])) {
            Object.assign(params, args[0]);
          } else {
            ['title', 'html', 'icon'].forEach(function (name, index) {
              var arg = args[index];

              if (typeof arg === 'string' || isElement(arg)) {
                params[name] = arg;
              } else if (arg !== undefined) {
                error("Unexpected type of ".concat(name, "! Expected \"string\" or \"Element\", got ").concat(typeof arg));
              }
            });
          }

          return params;
        };

        var swalPrefix = 'swal2-';

        var prefix = function prefix(items) {
          var result = {};

          for (var i in items) {
            result[items[i]] = swalPrefix + items[i];
          }

          return result;
        };

        var swalClasses = prefix(['container', 'shown', 'height-auto', 'iosfix', 'popup', 'modal', 'no-backdrop', 'no-transition', 'toast', 'toast-shown', 'show', 'hide', 'close', 'title', 'html-container', 'actions', 'confirm', 'deny', 'cancel', 'default-outline', 'footer', 'icon', 'icon-content', 'image', 'input', 'file', 'range', 'select', 'radio', 'checkbox', 'label', 'textarea', 'inputerror', 'input-label', 'validation-message', 'progress-steps', 'active-progress-step', 'progress-step', 'progress-step-line', 'loader', 'loading', 'styled', 'top', 'top-start', 'top-end', 'top-left', 'top-right', 'center', 'center-start', 'center-end', 'center-left', 'center-right', 'bottom', 'bottom-start', 'bottom-end', 'bottom-left', 'bottom-right', 'grow-row', 'grow-column', 'grow-fullscreen', 'rtl', 'timer-progress-bar', 'timer-progress-bar-container', 'scrollbar-measure', 'icon-success', 'icon-warning', 'icon-info', 'icon-question', 'icon-error']);
        var iconTypes = prefix(['success', 'warning', 'info', 'question', 'error']);

        var getContainer = function getContainer() {
          return document.body.querySelector(".".concat(swalClasses.container));
        };

        var elementBySelector = function elementBySelector(selectorString) {
          var container = getContainer();
          return container ? container.querySelector(selectorString) : null;
        };

        var elementByClass = function elementByClass(className) {
          return elementBySelector(".".concat(className));
        };

        var getPopup = function getPopup() {
          return elementByClass(swalClasses.popup);
        };

        var getIcon = function getIcon() {
          return elementByClass(swalClasses.icon);
        };

        var getTitle = function getTitle() {
          return elementByClass(swalClasses.title);
        };

        var getHtmlContainer = function getHtmlContainer() {
          return elementByClass(swalClasses['html-container']);
        };

        var getImage = function getImage() {
          return elementByClass(swalClasses.image);
        };

        var getProgressSteps = function getProgressSteps() {
          return elementByClass(swalClasses['progress-steps']);
        };

        var getValidationMessage = function getValidationMessage() {
          return elementByClass(swalClasses['validation-message']);
        };

        var getConfirmButton = function getConfirmButton() {
          return elementBySelector(".".concat(swalClasses.actions, " .").concat(swalClasses.confirm));
        };

        var getDenyButton = function getDenyButton() {
          return elementBySelector(".".concat(swalClasses.actions, " .").concat(swalClasses.deny));
        };

        var getInputLabel = function getInputLabel() {
          return elementByClass(swalClasses['input-label']);
        };

        var getLoader = function getLoader() {
          return elementBySelector(".".concat(swalClasses.loader));
        };

        var getCancelButton = function getCancelButton() {
          return elementBySelector(".".concat(swalClasses.actions, " .").concat(swalClasses.cancel));
        };

        var getActions = function getActions() {
          return elementByClass(swalClasses.actions);
        };

        var getFooter = function getFooter() {
          return elementByClass(swalClasses.footer);
        };

        var getTimerProgressBar = function getTimerProgressBar() {
          return elementByClass(swalClasses['timer-progress-bar']);
        };

        var getCloseButton = function getCloseButton() {
          return elementByClass(swalClasses.close);
        }; // https://github.com/jkup/focusable/blob/master/index.js


        var focusable = "\n  a[href],\n  area[href],\n  input:not([disabled]),\n  select:not([disabled]),\n  textarea:not([disabled]),\n  button:not([disabled]),\n  iframe,\n  object,\n  embed,\n  [tabindex=\"0\"],\n  [contenteditable],\n  audio[controls],\n  video[controls],\n  summary\n";

        var getFocusableElements = function getFocusableElements() {
          var focusableElementsWithTabindex = toArray(getPopup().querySelectorAll('[tabindex]:not([tabindex="-1"]):not([tabindex="0"])')) // sort according to tabindex
          .sort(function (a, b) {
            a = parseInt(a.getAttribute('tabindex'));
            b = parseInt(b.getAttribute('tabindex'));

            if (a > b) {
              return 1;
            } else if (a < b) {
              return -1;
            }

            return 0;
          });
          var otherFocusableElements = toArray(getPopup().querySelectorAll(focusable)).filter(function (el) {
            return el.getAttribute('tabindex') !== '-1';
          });
          return uniqueArray(focusableElementsWithTabindex.concat(otherFocusableElements)).filter(function (el) {
            return isVisible(el);
          });
        };

        var isModal = function isModal() {
          return !isToast() && !document.body.classList.contains(swalClasses['no-backdrop']);
        };

        var isToast = function isToast() {
          return document.body.classList.contains(swalClasses['toast-shown']);
        };

        var isLoading = function isLoading() {
          return getPopup().hasAttribute('data-loading');
        };

        var states = {
          previousBodyPadding: null
        };

        var setInnerHtml = function setInnerHtml(elem, html) {
          // #1926
          elem.textContent = '';

          if (html) {
            var parser = new DOMParser();
            var parsed = parser.parseFromString(html, "text/html");
            toArray(parsed.querySelector('head').childNodes).forEach(function (child) {
              elem.appendChild(child);
            });
            toArray(parsed.querySelector('body').childNodes).forEach(function (child) {
              elem.appendChild(child);
            });
          }
        };

        var hasClass = function hasClass(elem, className) {
          if (!className) {
            return false;
          }

          var classList = className.split(/\s+/);

          for (var i = 0; i < classList.length; i++) {
            if (!elem.classList.contains(classList[i])) {
              return false;
            }
          }

          return true;
        };

        var removeCustomClasses = function removeCustomClasses(elem, params) {
          toArray(elem.classList).forEach(function (className) {
            if (!Object.values(swalClasses).includes(className) && !Object.values(iconTypes).includes(className) && !Object.values(params.showClass).includes(className)) {
              elem.classList.remove(className);
            }
          });
        };

        var applyCustomClass = function applyCustomClass(elem, params, className) {
          removeCustomClasses(elem, params);

          if (params.customClass && params.customClass[className]) {
            if (typeof params.customClass[className] !== 'string' && !params.customClass[className].forEach) {
              return warn("Invalid type of customClass.".concat(className, "! Expected string or iterable object, got \"").concat(typeof params.customClass[className], "\""));
            }

            addClass(elem, params.customClass[className]);
          }
        };

        var getInput = function getInput(popup, inputType) {
          if (!inputType) {
            return null;
          }

          switch (inputType) {
            case 'select':
            case 'textarea':
            case 'file':
              return getChildByClass(popup, swalClasses[inputType]);

            case 'checkbox':
              return popup.querySelector(".".concat(swalClasses.checkbox, " input"));

            case 'radio':
              return popup.querySelector(".".concat(swalClasses.radio, " input:checked")) || popup.querySelector(".".concat(swalClasses.radio, " input:first-child"));

            case 'range':
              return popup.querySelector(".".concat(swalClasses.range, " input"));

            default:
              return getChildByClass(popup, swalClasses.input);
          }
        };

        var focusInput = function focusInput(input) {
          input.focus(); // place cursor at end of text in text input

          if (input.type !== 'file') {
            // http://stackoverflow.com/a/2345915
            var val = input.value;
            input.value = '';
            input.value = val;
          }
        };

        var toggleClass = function toggleClass(target, classList, condition) {
          if (!target || !classList) {
            return;
          }

          if (typeof classList === 'string') {
            classList = classList.split(/\s+/).filter(Boolean);
          }

          classList.forEach(function (className) {
            if (target.forEach) {
              target.forEach(function (elem) {
                condition ? elem.classList.add(className) : elem.classList.remove(className);
              });
            } else {
              condition ? target.classList.add(className) : target.classList.remove(className);
            }
          });
        };

        var addClass = function addClass(target, classList) {
          toggleClass(target, classList, true);
        };

        var removeClass = function removeClass(target, classList) {
          toggleClass(target, classList, false);
        };

        var getChildByClass = function getChildByClass(elem, className) {
          for (var i = 0; i < elem.childNodes.length; i++) {
            if (hasClass(elem.childNodes[i], className)) {
              return elem.childNodes[i];
            }
          }
        };

        var applyNumericalStyle = function applyNumericalStyle(elem, property, value) {
          if (value === "".concat(parseInt(value))) {
            value = parseInt(value);
          }

          if (value || parseInt(value) === 0) {
            elem.style[property] = typeof value === 'number' ? "".concat(value, "px") : value;
          } else {
            elem.style.removeProperty(property);
          }
        };

        var show = function show(elem) {
          var display = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'flex';
          elem.style.display = display;
        };

        var hide = function hide(elem) {
          elem.style.display = 'none';
        };

        var setStyle = function setStyle(parent, selector, property, value) {
          var el = parent.querySelector(selector);

          if (el) {
            el.style[property] = value;
          }
        };

        var toggle = function toggle(elem, condition, display) {
          condition ? show(elem, display) : hide(elem);
        }; // borrowed from jquery $(elem).is(':visible') implementation


        var isVisible = function isVisible(elem) {
          return !!(elem && (elem.offsetWidth || elem.offsetHeight || elem.getClientRects().length));
        };

        var allButtonsAreHidden = function allButtonsAreHidden() {
          return !isVisible(getConfirmButton()) && !isVisible(getDenyButton()) && !isVisible(getCancelButton());
        };

        var isScrollable = function isScrollable(elem) {
          return !!(elem.scrollHeight > elem.clientHeight);
        }; // borrowed from https://stackoverflow.com/a/46352119


        var hasCssAnimation = function hasCssAnimation(elem) {
          var style = window.getComputedStyle(elem);
          var animDuration = parseFloat(style.getPropertyValue('animation-duration') || '0');
          var transDuration = parseFloat(style.getPropertyValue('transition-duration') || '0');
          return animDuration > 0 || transDuration > 0;
        };

        var animateTimerProgressBar = function animateTimerProgressBar(timer) {
          var reset = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
          var timerProgressBar = getTimerProgressBar();

          if (isVisible(timerProgressBar)) {
            if (reset) {
              timerProgressBar.style.transition = 'none';
              timerProgressBar.style.width = '100%';
            }

            setTimeout(function () {
              timerProgressBar.style.transition = "width ".concat(timer / 1000, "s linear");
              timerProgressBar.style.width = '0%';
            }, 10);
          }
        };

        var stopTimerProgressBar = function stopTimerProgressBar() {
          var timerProgressBar = getTimerProgressBar();
          var timerProgressBarWidth = parseInt(window.getComputedStyle(timerProgressBar).width);
          timerProgressBar.style.removeProperty('transition');
          timerProgressBar.style.width = '100%';
          var timerProgressBarFullWidth = parseInt(window.getComputedStyle(timerProgressBar).width);
          var timerProgressBarPercent = parseInt(timerProgressBarWidth / timerProgressBarFullWidth * 100);
          timerProgressBar.style.removeProperty('transition');
          timerProgressBar.style.width = "".concat(timerProgressBarPercent, "%");
        }; // Detect Node env


        var isNodeEnv = function isNodeEnv() {
          return typeof window === 'undefined' || typeof document === 'undefined';
        };

        var sweetHTML = "\n <div aria-labelledby=\"".concat(swalClasses.title, "\" aria-describedby=\"").concat(swalClasses['html-container'], "\" class=\"").concat(swalClasses.popup, "\" tabindex=\"-1\">\n   <button type=\"button\" class=\"").concat(swalClasses.close, "\"></button>\n   <ul class=\"").concat(swalClasses['progress-steps'], "\"></ul>\n   <div class=\"").concat(swalClasses.icon, "\"></div>\n   <img class=\"").concat(swalClasses.image, "\" />\n   <h2 class=\"").concat(swalClasses.title, "\" id=\"").concat(swalClasses.title, "\"></h2>\n   <div class=\"").concat(swalClasses['html-container'], "\" id=\"").concat(swalClasses['html-container'], "\"></div>\n   <input class=\"").concat(swalClasses.input, "\" />\n   <input type=\"file\" class=\"").concat(swalClasses.file, "\" />\n   <div class=\"").concat(swalClasses.range, "\">\n     <input type=\"range\" />\n     <output></output>\n   </div>\n   <select class=\"").concat(swalClasses.select, "\"></select>\n   <div class=\"").concat(swalClasses.radio, "\"></div>\n   <label for=\"").concat(swalClasses.checkbox, "\" class=\"").concat(swalClasses.checkbox, "\">\n     <input type=\"checkbox\" />\n     <span class=\"").concat(swalClasses.label, "\"></span>\n   </label>\n   <textarea class=\"").concat(swalClasses.textarea, "\"></textarea>\n   <div class=\"").concat(swalClasses['validation-message'], "\" id=\"").concat(swalClasses['validation-message'], "\"></div>\n   <div class=\"").concat(swalClasses.actions, "\">\n     <div class=\"").concat(swalClasses.loader, "\"></div>\n     <button type=\"button\" class=\"").concat(swalClasses.confirm, "\"></button>\n     <button type=\"button\" class=\"").concat(swalClasses.deny, "\"></button>\n     <button type=\"button\" class=\"").concat(swalClasses.cancel, "\"></button>\n   </div>\n   <div class=\"").concat(swalClasses.footer, "\"></div>\n   <div class=\"").concat(swalClasses['timer-progress-bar-container'], "\">\n     <div class=\"").concat(swalClasses['timer-progress-bar'], "\"></div>\n   </div>\n </div>\n").replace(/(^|\n)\s*/g, '');

        var resetOldContainer = function resetOldContainer() {
          var oldContainer = getContainer();

          if (!oldContainer) {
            return false;
          }

          oldContainer.remove();
          removeClass([document.documentElement, document.body], [swalClasses['no-backdrop'], swalClasses['toast-shown'], swalClasses['has-column']]);
          return true;
        };

        var resetValidationMessage = function resetValidationMessage() {
          if (Swal.isVisible()) {
            Swal.resetValidationMessage();
          }
        };

        var addInputChangeListeners = function addInputChangeListeners() {
          var popup = getPopup();
          var input = getChildByClass(popup, swalClasses.input);
          var file = getChildByClass(popup, swalClasses.file);
          var range = popup.querySelector(".".concat(swalClasses.range, " input"));
          var rangeOutput = popup.querySelector(".".concat(swalClasses.range, " output"));
          var select = getChildByClass(popup, swalClasses.select);
          var checkbox = popup.querySelector(".".concat(swalClasses.checkbox, " input"));
          var textarea = getChildByClass(popup, swalClasses.textarea);
          input.oninput = resetValidationMessage;
          file.onchange = resetValidationMessage;
          select.onchange = resetValidationMessage;
          checkbox.onchange = resetValidationMessage;
          textarea.oninput = resetValidationMessage;

          range.oninput = function () {
            resetValidationMessage();
            rangeOutput.value = range.value;
          };

          range.onchange = function () {
            resetValidationMessage();
            range.nextSibling.value = range.value;
          };
        };

        var getTarget = function getTarget(target) {
          return typeof target === 'string' ? document.querySelector(target) : target;
        };

        var setupAccessibility = function setupAccessibility(params) {
          var popup = getPopup();
          popup.setAttribute('role', params.toast ? 'alert' : 'dialog');
          popup.setAttribute('aria-live', params.toast ? 'polite' : 'assertive');

          if (!params.toast) {
            popup.setAttribute('aria-modal', 'true');
          }
        };

        var setupRTL = function setupRTL(targetElement) {
          if (window.getComputedStyle(targetElement).direction === 'rtl') {
            addClass(getContainer(), swalClasses.rtl);
          }
        };
        /*
         * Add modal + backdrop to DOM
         */


        var init = function init(params) {
          // Clean up the old popup container if it exists
          var oldContainerExisted = resetOldContainer();
          /* istanbul ignore if */

          if (isNodeEnv()) {
            error('SweetAlert2 requires document to initialize');
            return;
          }

          var container = document.createElement('div');
          container.className = swalClasses.container;

          if (oldContainerExisted) {
            addClass(container, swalClasses['no-transition']);
          }

          setInnerHtml(container, sweetHTML);
          var targetElement = getTarget(params.target);
          targetElement.appendChild(container);
          setupAccessibility(params);
          setupRTL(targetElement);
          addInputChangeListeners();
        };

        var parseHtmlToContainer = function parseHtmlToContainer(param, target) {
          // DOM element
          if (param instanceof HTMLElement) {
            target.appendChild(param); // Object
          } else if (typeof param === 'object') {
            handleObject(param, target); // Plain string
          } else if (param) {
            setInnerHtml(target, param);
          }
        };

        var handleObject = function handleObject(param, target) {
          // JQuery element(s)
          if (param.jquery) {
            handleJqueryElem(target, param); // For other objects use their string representation
          } else {
            setInnerHtml(target, param.toString());
          }
        };

        var handleJqueryElem = function handleJqueryElem(target, elem) {
          target.textContent = '';

          if (0 in elem) {
            for (var i = 0; (i in elem); i++) {
              target.appendChild(elem[i].cloneNode(true));
            }
          } else {
            target.appendChild(elem.cloneNode(true));
          }
        };

        var animationEndEvent = function () {
          // Prevent run in Node env

          /* istanbul ignore if */
          if (isNodeEnv()) {
            return false;
          }

          var testEl = document.createElement('div');
          var transEndEventNames = {
            WebkitAnimation: 'webkitAnimationEnd',
            OAnimation: 'oAnimationEnd oanimationend',
            animation: 'animationend'
          };

          for (var i in transEndEventNames) {
            if (Object.prototype.hasOwnProperty.call(transEndEventNames, i) && typeof testEl.style[i] !== 'undefined') {
              return transEndEventNames[i];
            }
          }

          return false;
        }(); // https://github.com/twbs/bootstrap/blob/master/js/src/modal.js


        var measureScrollbar = function measureScrollbar() {
          var scrollDiv = document.createElement('div');
          scrollDiv.className = swalClasses['scrollbar-measure'];
          document.body.appendChild(scrollDiv);
          var scrollbarWidth = scrollDiv.getBoundingClientRect().width - scrollDiv.clientWidth;
          document.body.removeChild(scrollDiv);
          return scrollbarWidth;
        };

        var renderActions = function renderActions(instance, params) {
          var actions = getActions();
          var loader = getLoader();
          var confirmButton = getConfirmButton();
          var denyButton = getDenyButton();
          var cancelButton = getCancelButton(); // Actions (buttons) wrapper

          if (!params.showConfirmButton && !params.showDenyButton && !params.showCancelButton) {
            hide(actions);
          } else {
            show(actions);
          } // Custom class


          applyCustomClass(actions, params, 'actions'); // Render buttons

          renderButton(confirmButton, 'confirm', params);
          renderButton(denyButton, 'deny', params);
          renderButton(cancelButton, 'cancel', params);
          handleButtonsStyling(confirmButton, denyButton, cancelButton, params);

          if (params.reverseButtons) {
            actions.insertBefore(cancelButton, loader);
            actions.insertBefore(denyButton, loader);
            actions.insertBefore(confirmButton, loader);
          } // Loader


          setInnerHtml(loader, params.loaderHtml);
          applyCustomClass(loader, params, 'loader');
        };

        function handleButtonsStyling(confirmButton, denyButton, cancelButton, params) {
          if (!params.buttonsStyling) {
            return removeClass([confirmButton, denyButton, cancelButton], swalClasses.styled);
          }

          addClass([confirmButton, denyButton, cancelButton], swalClasses.styled); // Buttons background colors

          if (params.confirmButtonColor) {
            confirmButton.style.backgroundColor = params.confirmButtonColor;
            addClass(confirmButton, swalClasses['default-outline']);
          }

          if (params.denyButtonColor) {
            denyButton.style.backgroundColor = params.denyButtonColor;
            addClass(denyButton, swalClasses['default-outline']);
          }

          if (params.cancelButtonColor) {
            cancelButton.style.backgroundColor = params.cancelButtonColor;
            addClass(cancelButton, swalClasses['default-outline']);
          }
        }

        function renderButton(button, buttonType, params) {
          toggle(button, params["show".concat(capitalizeFirstLetter(buttonType), "Button")], 'inline-block');
          setInnerHtml(button, params["".concat(buttonType, "ButtonText")]); // Set caption text

          button.setAttribute('aria-label', params["".concat(buttonType, "ButtonAriaLabel")]); // ARIA label
          // Add buttons custom classes

          button.className = swalClasses[buttonType];
          applyCustomClass(button, params, "".concat(buttonType, "Button"));
          addClass(button, params["".concat(buttonType, "ButtonClass")]);
        }

        function handleBackdropParam(container, backdrop) {
          if (typeof backdrop === 'string') {
            container.style.background = backdrop;
          } else if (!backdrop) {
            addClass([document.documentElement, document.body], swalClasses['no-backdrop']);
          }
        }

        function handlePositionParam(container, position) {
          if (position in swalClasses) {
            addClass(container, swalClasses[position]);
          } else {
            warn('The "position" parameter is not valid, defaulting to "center"');
            addClass(container, swalClasses.center);
          }
        }

        function handleGrowParam(container, grow) {
          if (grow && typeof grow === 'string') {
            var growClass = "grow-".concat(grow);

            if (growClass in swalClasses) {
              addClass(container, swalClasses[growClass]);
            }
          }
        }

        var renderContainer = function renderContainer(instance, params) {
          var container = getContainer();

          if (!container) {
            return;
          }

          handleBackdropParam(container, params.backdrop);
          handlePositionParam(container, params.position);
          handleGrowParam(container, params.grow); // Custom class

          applyCustomClass(container, params, 'container');
        };
        /**
         * This module containts `WeakMap`s for each effectively-"private  property" that a `Swal` has.
         * For example, to set the private property "foo" of `this` to "bar", you can `privateProps.foo.set(this, 'bar')`
         * This is the approach that Babel will probably take to implement private methods/fields
         *   https://github.com/tc39/proposal-private-methods
         *   https://github.com/babel/babel/pull/7555
         * Once we have the changes from that PR in Babel, and our core class fits reasonable in *one module*
         *   then we can use that language feature.
         */


        var privateProps = {
          awaitingPromise: new WeakMap(),
          promise: new WeakMap(),
          innerParams: new WeakMap(),
          domCache: new WeakMap()
        };
        var inputTypes = ['input', 'file', 'range', 'select', 'radio', 'checkbox', 'textarea'];

        var renderInput = function renderInput(instance, params) {
          var popup = getPopup();
          var innerParams = privateProps.innerParams.get(instance);
          var rerender = !innerParams || params.input !== innerParams.input;
          inputTypes.forEach(function (inputType) {
            var inputClass = swalClasses[inputType];
            var inputContainer = getChildByClass(popup, inputClass); // set attributes

            setAttributes(inputType, params.inputAttributes); // set class

            inputContainer.className = inputClass;

            if (rerender) {
              hide(inputContainer);
            }
          });

          if (params.input) {
            if (rerender) {
              showInput(params);
            } // set custom class


            setCustomClass(params);
          }
        };

        var showInput = function showInput(params) {
          if (!renderInputType[params.input]) {
            return error("Unexpected type of input! Expected \"text\", \"email\", \"password\", \"number\", \"tel\", \"select\", \"radio\", \"checkbox\", \"textarea\", \"file\" or \"url\", got \"".concat(params.input, "\""));
          }

          var inputContainer = getInputContainer(params.input);
          var input = renderInputType[params.input](inputContainer, params);
          show(input); // input autofocus

          setTimeout(function () {
            focusInput(input);
          });
        };

        var removeAttributes = function removeAttributes(input) {
          for (var i = 0; i < input.attributes.length; i++) {
            var attrName = input.attributes[i].name;

            if (!['type', 'value', 'style'].includes(attrName)) {
              input.removeAttribute(attrName);
            }
          }
        };

        var setAttributes = function setAttributes(inputType, inputAttributes) {
          var input = getInput(getPopup(), inputType);

          if (!input) {
            return;
          }

          removeAttributes(input);

          for (var attr in inputAttributes) {
            input.setAttribute(attr, inputAttributes[attr]);
          }
        };

        var setCustomClass = function setCustomClass(params) {
          var inputContainer = getInputContainer(params.input);

          if (params.customClass) {
            addClass(inputContainer, params.customClass.input);
          }
        };

        var setInputPlaceholder = function setInputPlaceholder(input, params) {
          if (!input.placeholder || params.inputPlaceholder) {
            input.placeholder = params.inputPlaceholder;
          }
        };

        var setInputLabel = function setInputLabel(input, prependTo, params) {
          if (params.inputLabel) {
            input.id = swalClasses.input;
            var label = document.createElement('label');
            var labelClass = swalClasses['input-label'];
            label.setAttribute('for', input.id);
            label.className = labelClass;
            addClass(label, params.customClass.inputLabel);
            label.innerText = params.inputLabel;
            prependTo.insertAdjacentElement('beforebegin', label);
          }
        };

        var getInputContainer = function getInputContainer(inputType) {
          var inputClass = swalClasses[inputType] ? swalClasses[inputType] : swalClasses.input;
          return getChildByClass(getPopup(), inputClass);
        };

        var renderInputType = {};

        renderInputType.text = renderInputType.email = renderInputType.password = renderInputType.number = renderInputType.tel = renderInputType.url = function (input, params) {
          if (typeof params.inputValue === 'string' || typeof params.inputValue === 'number') {
            input.value = params.inputValue;
          } else if (!isPromise(params.inputValue)) {
            warn("Unexpected type of inputValue! Expected \"string\", \"number\" or \"Promise\", got \"".concat(typeof params.inputValue, "\""));
          }

          setInputLabel(input, input, params);
          setInputPlaceholder(input, params);
          input.type = params.input;
          return input;
        };

        renderInputType.file = function (input, params) {
          setInputLabel(input, input, params);
          setInputPlaceholder(input, params);
          return input;
        };

        renderInputType.range = function (range, params) {
          var rangeInput = range.querySelector('input');
          var rangeOutput = range.querySelector('output');
          rangeInput.value = params.inputValue;
          rangeInput.type = params.input;
          rangeOutput.value = params.inputValue;
          setInputLabel(rangeInput, range, params);
          return range;
        };

        renderInputType.select = function (select, params) {
          select.textContent = '';

          if (params.inputPlaceholder) {
            var placeholder = document.createElement('option');
            setInnerHtml(placeholder, params.inputPlaceholder);
            placeholder.value = '';
            placeholder.disabled = true;
            placeholder.selected = true;
            select.appendChild(placeholder);
          }

          setInputLabel(select, select, params);
          return select;
        };

        renderInputType.radio = function (radio) {
          radio.textContent = '';
          return radio;
        };

        renderInputType.checkbox = function (checkboxContainer, params) {
          var checkbox = getInput(getPopup(), 'checkbox');
          checkbox.value = 1;
          checkbox.id = swalClasses.checkbox;
          checkbox.checked = Boolean(params.inputValue);
          var label = checkboxContainer.querySelector('span');
          setInnerHtml(label, params.inputPlaceholder);
          return checkboxContainer;
        };

        renderInputType.textarea = function (textarea, params) {
          textarea.value = params.inputValue;
          setInputPlaceholder(textarea, params);
          setInputLabel(textarea, textarea, params);

          var getMargin = function getMargin(el) {
            return parseInt(window.getComputedStyle(el).marginLeft) + parseInt(window.getComputedStyle(el).marginRight);
          };

          setTimeout(function () {
            // #2291
            if ('MutationObserver' in window) {
              // #1699
              var initialPopupWidth = parseInt(window.getComputedStyle(getPopup()).width);

              var textareaResizeHandler = function textareaResizeHandler() {
                var textareaWidth = textarea.offsetWidth + getMargin(textarea);

                if (textareaWidth > initialPopupWidth) {
                  getPopup().style.width = "".concat(textareaWidth, "px");
                } else {
                  getPopup().style.width = null;
                }
              };

              new MutationObserver(textareaResizeHandler).observe(textarea, {
                attributes: true,
                attributeFilter: ['style']
              });
            }
          });
          return textarea;
        };

        var renderContent = function renderContent(instance, params) {
          var htmlContainer = getHtmlContainer();
          applyCustomClass(htmlContainer, params, 'htmlContainer'); // Content as HTML

          if (params.html) {
            parseHtmlToContainer(params.html, htmlContainer);
            show(htmlContainer, 'block'); // Content as plain text
          } else if (params.text) {
            htmlContainer.textContent = params.text;
            show(htmlContainer, 'block'); // No content
          } else {
            hide(htmlContainer);
          }

          renderInput(instance, params);
        };

        var renderFooter = function renderFooter(instance, params) {
          var footer = getFooter();
          toggle(footer, params.footer);

          if (params.footer) {
            parseHtmlToContainer(params.footer, footer);
          } // Custom class


          applyCustomClass(footer, params, 'footer');
        };

        var renderCloseButton = function renderCloseButton(instance, params) {
          var closeButton = getCloseButton();
          setInnerHtml(closeButton, params.closeButtonHtml); // Custom class

          applyCustomClass(closeButton, params, 'closeButton');
          toggle(closeButton, params.showCloseButton);
          closeButton.setAttribute('aria-label', params.closeButtonAriaLabel);
        };

        var renderIcon = function renderIcon(instance, params) {
          var innerParams = privateProps.innerParams.get(instance);
          var icon = getIcon(); // if the given icon already rendered, apply the styling without re-rendering the icon

          if (innerParams && params.icon === innerParams.icon) {
            // Custom or default content
            setContent(icon, params);
            applyStyles(icon, params);
            return;
          }

          if (!params.icon && !params.iconHtml) {
            return hide(icon);
          }

          if (params.icon && Object.keys(iconTypes).indexOf(params.icon) === -1) {
            error("Unknown icon! Expected \"success\", \"error\", \"warning\", \"info\" or \"question\", got \"".concat(params.icon, "\""));
            return hide(icon);
          }

          show(icon); // Custom or default content

          setContent(icon, params);
          applyStyles(icon, params); // Animate icon

          addClass(icon, params.showClass.icon);
        };

        var applyStyles = function applyStyles(icon, params) {
          for (var iconType in iconTypes) {
            if (params.icon !== iconType) {
              removeClass(icon, iconTypes[iconType]);
            }
          }

          addClass(icon, iconTypes[params.icon]); // Icon color

          setColor(icon, params); // Success icon background color

          adjustSuccessIconBackgoundColor(); // Custom class

          applyCustomClass(icon, params, 'icon');
        }; // Adjust success icon background color to match the popup background color


        var adjustSuccessIconBackgoundColor = function adjustSuccessIconBackgoundColor() {
          var popup = getPopup();
          var popupBackgroundColor = window.getComputedStyle(popup).getPropertyValue('background-color');
          var successIconParts = popup.querySelectorAll('[class^=swal2-success-circular-line], .swal2-success-fix');

          for (var i = 0; i < successIconParts.length; i++) {
            successIconParts[i].style.backgroundColor = popupBackgroundColor;
          }
        };

        var setContent = function setContent(icon, params) {
          icon.textContent = '';

          if (params.iconHtml) {
            setInnerHtml(icon, iconContent(params.iconHtml));
          } else if (params.icon === 'success') {
            setInnerHtml(icon, "\n      <div class=\"swal2-success-circular-line-left\"></div>\n      <span class=\"swal2-success-line-tip\"></span> <span class=\"swal2-success-line-long\"></span>\n      <div class=\"swal2-success-ring\"></div> <div class=\"swal2-success-fix\"></div>\n      <div class=\"swal2-success-circular-line-right\"></div>\n    ");
          } else if (params.icon === 'error') {
            setInnerHtml(icon, "\n      <span class=\"swal2-x-mark\">\n        <span class=\"swal2-x-mark-line-left\"></span>\n        <span class=\"swal2-x-mark-line-right\"></span>\n      </span>\n    ");
          } else {
            var defaultIconHtml = {
              question: '?',
              warning: '!',
              info: 'i'
            };
            setInnerHtml(icon, iconContent(defaultIconHtml[params.icon]));
          }
        };

        var setColor = function setColor(icon, params) {
          if (!params.iconColor) {
            return;
          }

          icon.style.color = params.iconColor;
          icon.style.borderColor = params.iconColor;

          for (var _i = 0, _arr = ['.swal2-success-line-tip', '.swal2-success-line-long', '.swal2-x-mark-line-left', '.swal2-x-mark-line-right']; _i < _arr.length; _i++) {
            var sel = _arr[_i];
            setStyle(icon, sel, 'backgroundColor', params.iconColor);
          }

          setStyle(icon, '.swal2-success-ring', 'borderColor', params.iconColor);
        };

        var iconContent = function iconContent(content) {
          return "<div class=\"".concat(swalClasses['icon-content'], "\">").concat(content, "</div>");
        };

        var renderImage = function renderImage(instance, params) {
          var image = getImage();

          if (!params.imageUrl) {
            return hide(image);
          }

          show(image, ''); // Src, alt

          image.setAttribute('src', params.imageUrl);
          image.setAttribute('alt', params.imageAlt); // Width, height

          applyNumericalStyle(image, 'width', params.imageWidth);
          applyNumericalStyle(image, 'height', params.imageHeight); // Class

          image.className = swalClasses.image;
          applyCustomClass(image, params, 'image');
        };

        var createStepElement = function createStepElement(step) {
          var stepEl = document.createElement('li');
          addClass(stepEl, swalClasses['progress-step']);
          setInnerHtml(stepEl, step);
          return stepEl;
        };

        var createLineElement = function createLineElement(params) {
          var lineEl = document.createElement('li');
          addClass(lineEl, swalClasses['progress-step-line']);

          if (params.progressStepsDistance) {
            lineEl.style.width = params.progressStepsDistance;
          }

          return lineEl;
        };

        var renderProgressSteps = function renderProgressSteps(instance, params) {
          var progressStepsContainer = getProgressSteps();

          if (!params.progressSteps || params.progressSteps.length === 0) {
            return hide(progressStepsContainer);
          }

          show(progressStepsContainer);
          progressStepsContainer.textContent = '';

          if (params.currentProgressStep >= params.progressSteps.length) {
            warn('Invalid currentProgressStep parameter, it should be less than progressSteps.length ' + '(currentProgressStep like JS arrays starts from 0)');
          }

          params.progressSteps.forEach(function (step, index) {
            var stepEl = createStepElement(step);
            progressStepsContainer.appendChild(stepEl);

            if (index === params.currentProgressStep) {
              addClass(stepEl, swalClasses['active-progress-step']);
            }

            if (index !== params.progressSteps.length - 1) {
              var lineEl = createLineElement(params);
              progressStepsContainer.appendChild(lineEl);
            }
          });
        };

        var renderTitle = function renderTitle(instance, params) {
          var title = getTitle();
          toggle(title, params.title || params.titleText, 'block');

          if (params.title) {
            parseHtmlToContainer(params.title, title);
          }

          if (params.titleText) {
            title.innerText = params.titleText;
          } // Custom class


          applyCustomClass(title, params, 'title');
        };

        var renderPopup = function renderPopup(instance, params) {
          var container = getContainer();
          var popup = getPopup(); // Width

          if (params.toast) {
            // #2170
            applyNumericalStyle(container, 'width', params.width);
            popup.style.width = '100%';
            popup.insertBefore(getLoader(), getIcon());
          } else {
            applyNumericalStyle(popup, 'width', params.width);
          } // Padding


          applyNumericalStyle(popup, 'padding', params.padding); // Background

          if (params.background) {
            popup.style.background = params.background;
          }

          hide(getValidationMessage()); // Classes

          addClasses(popup, params);
        };

        var addClasses = function addClasses(popup, params) {
          // Default Class + showClass when updating Swal.update({})
          popup.className = "".concat(swalClasses.popup, " ").concat(isVisible(popup) ? params.showClass.popup : '');

          if (params.toast) {
            addClass([document.documentElement, document.body], swalClasses['toast-shown']);
            addClass(popup, swalClasses.toast);
          } else {
            addClass(popup, swalClasses.modal);
          } // Custom class


          applyCustomClass(popup, params, 'popup');

          if (typeof params.customClass === 'string') {
            addClass(popup, params.customClass);
          } // Icon class (#1842)


          if (params.icon) {
            addClass(popup, swalClasses["icon-".concat(params.icon)]);
          }
        };

        var render = function render(instance, params) {
          renderPopup(instance, params);
          renderContainer(instance, params);
          renderProgressSteps(instance, params);
          renderIcon(instance, params);
          renderImage(instance, params);
          renderTitle(instance, params);
          renderCloseButton(instance, params);
          renderContent(instance, params);
          renderActions(instance, params);
          renderFooter(instance, params);

          if (typeof params.didRender === 'function') {
            params.didRender(getPopup());
          }
        };
        /*
         * Global function to determine if SweetAlert2 popup is shown
         */


        var isVisible$1 = function isVisible$1() {
          return isVisible(getPopup());
        };
        /*
         * Global function to click 'Confirm' button
         */


        var clickConfirm = function clickConfirm() {
          return getConfirmButton() && getConfirmButton().click();
        };
        /*
         * Global function to click 'Deny' button
         */


        var clickDeny = function clickDeny() {
          return getDenyButton() && getDenyButton().click();
        };
        /*
         * Global function to click 'Cancel' button
         */


        var clickCancel = function clickCancel() {
          return getCancelButton() && getCancelButton().click();
        };

        function fire() {
          var Swal = this;

          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }

          return _construct(Swal, args);
        }
        /**
         * Returns an extended version of `Swal` containing `params` as defaults.
         * Useful for reusing Swal configuration.
         *
         * For example:
         *
         * Before:
         * const textPromptOptions = { input: 'text', showCancelButton: true }
         * const {value: firstName} = await Swal.fire({ ...textPromptOptions, title: 'What is your first name?' })
         * const {value: lastName} = await Swal.fire({ ...textPromptOptions, title: 'What is your last name?' })
         *
         * After:
         * const TextPrompt = Swal.mixin({ input: 'text', showCancelButton: true })
         * const {value: firstName} = await TextPrompt('What is your first name?')
         * const {value: lastName} = await TextPrompt('What is your last name?')
         *
         * @param mixinParams
         */


        function mixin(mixinParams) {
          var MixinSwal = /*#__PURE__*/function (_this) {
            function MixinSwal() {
              _classCallCheck(this, MixinSwal);

              return _callSuper(this, MixinSwal, arguments);
            }

            _inherits(MixinSwal, _this);

            return _createClass(MixinSwal, [{
              key: "_main",
              value: function _main(params, priorityMixinParams) {
                return _get(_getPrototypeOf(MixinSwal.prototype), "_main", this).call(this, params, Object.assign({}, mixinParams, priorityMixinParams));
              }
            }]);
          }(this);

          return MixinSwal;
        }
        /**
         * Shows loader (spinner), this is useful with AJAX requests.
         * By default the loader be shown instead of the "Confirm" button.
         */


        var showLoading = function showLoading(buttonToReplace) {
          var popup = getPopup();

          if (!popup) {
            Swal.fire();
          }

          popup = getPopup();
          var loader = getLoader();

          if (isToast()) {
            hide(getIcon());
          } else {
            replaceButton(popup, buttonToReplace);
          }

          show(loader);
          popup.setAttribute('data-loading', true);
          popup.setAttribute('aria-busy', true);
          popup.focus();
        };

        var replaceButton = function replaceButton(popup, buttonToReplace) {
          var actions = getActions();
          var loader = getLoader();

          if (!buttonToReplace && isVisible(getConfirmButton())) {
            buttonToReplace = getConfirmButton();
          }

          show(actions);

          if (buttonToReplace) {
            hide(buttonToReplace);
            loader.setAttribute('data-button-to-replace', buttonToReplace.className);
          }

          loader.parentNode.insertBefore(loader, buttonToReplace);
          addClass([popup, actions], swalClasses.loading);
        };

        var RESTORE_FOCUS_TIMEOUT = 100;
        var globalState = {};

        var focusPreviousActiveElement = function focusPreviousActiveElement() {
          if (globalState.previousActiveElement && globalState.previousActiveElement.focus) {
            globalState.previousActiveElement.focus();
            globalState.previousActiveElement = null;
          } else if (document.body) {
            document.body.focus();
          }
        }; // Restore previous active (focused) element


        var restoreActiveElement = function restoreActiveElement(returnFocus) {
          return new Promise(function (resolve) {
            if (!returnFocus) {
              return resolve();
            }

            var x = window.scrollX;
            var y = window.scrollY;
            globalState.restoreFocusTimeout = setTimeout(function () {
              focusPreviousActiveElement();
              resolve();
            }, RESTORE_FOCUS_TIMEOUT); // issues/900

            window.scrollTo(x, y);
          });
        };
        /**
         * If `timer` parameter is set, returns number of milliseconds of timer remained.
         * Otherwise, returns undefined.
         */


        var getTimerLeft = function getTimerLeft() {
          return globalState.timeout && globalState.timeout.getTimerLeft();
        };
        /**
         * Stop timer. Returns number of milliseconds of timer remained.
         * If `timer` parameter isn't set, returns undefined.
         */


        var stopTimer = function stopTimer() {
          if (globalState.timeout) {
            stopTimerProgressBar();
            return globalState.timeout.stop();
          }
        };
        /**
         * Resume timer. Returns number of milliseconds of timer remained.
         * If `timer` parameter isn't set, returns undefined.
         */


        var resumeTimer = function resumeTimer() {
          if (globalState.timeout) {
            var remaining = globalState.timeout.start();
            animateTimerProgressBar(remaining);
            return remaining;
          }
        };
        /**
         * Resume timer. Returns number of milliseconds of timer remained.
         * If `timer` parameter isn't set, returns undefined.
         */


        var toggleTimer = function toggleTimer() {
          var timer = globalState.timeout;
          return timer && (timer.running ? stopTimer() : resumeTimer());
        };
        /**
         * Increase timer. Returns number of milliseconds of an updated timer.
         * If `timer` parameter isn't set, returns undefined.
         */


        var increaseTimer = function increaseTimer(n) {
          if (globalState.timeout) {
            var remaining = globalState.timeout.increase(n);
            animateTimerProgressBar(remaining, true);
            return remaining;
          }
        };
        /**
         * Check if timer is running. Returns true if timer is running
         * or false if timer is paused or stopped.
         * If `timer` parameter isn't set, returns undefined
         */


        var isTimerRunning = function isTimerRunning() {
          return globalState.timeout && globalState.timeout.isRunning();
        };

        var bodyClickListenerAdded = false;
        var clickHandlers = {};

        function bindClickHandler() {
          var attr = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'data-swal-template';
          clickHandlers[attr] = this;

          if (!bodyClickListenerAdded) {
            document.body.addEventListener('click', bodyClickListener);
            bodyClickListenerAdded = true;
          }
        }

        var bodyClickListener = function bodyClickListener(event) {
          for (var el = event.target; el && el !== document; el = el.parentNode) {
            for (var attr in clickHandlers) {
              var template = el.getAttribute(attr);

              if (template) {
                clickHandlers[attr].fire({
                  template: template
                });
                return;
              }
            }
          }
        };

        var defaultParams = {
          title: '',
          titleText: '',
          text: '',
          html: '',
          footer: '',
          icon: undefined,
          iconColor: undefined,
          iconHtml: undefined,
          template: undefined,
          toast: false,
          showClass: {
            popup: 'swal2-show',
            backdrop: 'swal2-backdrop-show',
            icon: 'swal2-icon-show'
          },
          hideClass: {
            popup: 'swal2-hide',
            backdrop: 'swal2-backdrop-hide',
            icon: 'swal2-icon-hide'
          },
          customClass: {},
          target: 'body',
          backdrop: true,
          heightAuto: true,
          allowOutsideClick: true,
          allowEscapeKey: true,
          allowEnterKey: true,
          stopKeydownPropagation: true,
          keydownListenerCapture: false,
          showConfirmButton: true,
          showDenyButton: false,
          showCancelButton: false,
          preConfirm: undefined,
          preDeny: undefined,
          confirmButtonText: 'OK',
          confirmButtonAriaLabel: '',
          confirmButtonColor: undefined,
          denyButtonText: 'No',
          denyButtonAriaLabel: '',
          denyButtonColor: undefined,
          cancelButtonText: 'Cancel',
          cancelButtonAriaLabel: '',
          cancelButtonColor: undefined,
          buttonsStyling: true,
          reverseButtons: false,
          focusConfirm: true,
          focusDeny: false,
          focusCancel: false,
          returnFocus: true,
          showCloseButton: false,
          closeButtonHtml: '&times;',
          closeButtonAriaLabel: 'Close this dialog',
          loaderHtml: '',
          showLoaderOnConfirm: false,
          showLoaderOnDeny: false,
          imageUrl: undefined,
          imageWidth: undefined,
          imageHeight: undefined,
          imageAlt: '',
          timer: undefined,
          timerProgressBar: false,
          width: undefined,
          padding: undefined,
          background: undefined,
          input: undefined,
          inputPlaceholder: '',
          inputLabel: '',
          inputValue: '',
          inputOptions: {},
          inputAutoTrim: true,
          inputAttributes: {},
          inputValidator: undefined,
          returnInputValueOnDeny: false,
          validationMessage: undefined,
          grow: false,
          position: 'center',
          progressSteps: [],
          currentProgressStep: undefined,
          progressStepsDistance: undefined,
          willOpen: undefined,
          didOpen: undefined,
          didRender: undefined,
          willClose: undefined,
          didClose: undefined,
          didDestroy: undefined,
          scrollbarPadding: true
        };
        var updatableParams = ['allowEscapeKey', 'allowOutsideClick', 'background', 'buttonsStyling', 'cancelButtonAriaLabel', 'cancelButtonColor', 'cancelButtonText', 'closeButtonAriaLabel', 'closeButtonHtml', 'confirmButtonAriaLabel', 'confirmButtonColor', 'confirmButtonText', 'currentProgressStep', 'customClass', 'denyButtonAriaLabel', 'denyButtonColor', 'denyButtonText', 'didClose', 'didDestroy', 'footer', 'hideClass', 'html', 'icon', 'iconColor', 'iconHtml', 'imageAlt', 'imageHeight', 'imageUrl', 'imageWidth', 'preConfirm', 'preDeny', 'progressSteps', 'returnFocus', 'reverseButtons', 'showCancelButton', 'showCloseButton', 'showConfirmButton', 'showDenyButton', 'text', 'title', 'titleText', 'willClose'];
        var deprecatedParams = {};
        var toastIncompatibleParams = ['allowOutsideClick', 'allowEnterKey', 'backdrop', 'focusConfirm', 'focusDeny', 'focusCancel', 'returnFocus', 'heightAuto', 'keydownListenerCapture'];
        /**
         * Is valid parameter
         * @param {String} paramName
         */

        var isValidParameter = function isValidParameter(paramName) {
          return Object.prototype.hasOwnProperty.call(defaultParams, paramName);
        };
        /**
         * Is valid parameter for Swal.update() method
         * @param {String} paramName
         */


        var isUpdatableParameter = function isUpdatableParameter(paramName) {
          return updatableParams.indexOf(paramName) !== -1;
        };
        /**
         * Is deprecated parameter
         * @param {String} paramName
         */


        var isDeprecatedParameter = function isDeprecatedParameter(paramName) {
          return deprecatedParams[paramName];
        };

        var checkIfParamIsValid = function checkIfParamIsValid(param) {
          if (!isValidParameter(param)) {
            warn("Unknown parameter \"".concat(param, "\""));
          }
        };

        var checkIfToastParamIsValid = function checkIfToastParamIsValid(param) {
          if (toastIncompatibleParams.includes(param)) {
            warn("The parameter \"".concat(param, "\" is incompatible with toasts"));
          }
        };

        var checkIfParamIsDeprecated = function checkIfParamIsDeprecated(param) {
          if (isDeprecatedParameter(param)) {
            warnAboutDeprecation(param, isDeprecatedParameter(param));
          }
        };
        /**
         * Show relevant warnings for given params
         *
         * @param params
         */


        var showWarningsForParams = function showWarningsForParams(params) {
          if (!params.backdrop && params.allowOutsideClick) {
            warn('"allowOutsideClick" parameter requires `backdrop` parameter to be set to `true`');
          }

          for (var param in params) {
            checkIfParamIsValid(param);

            if (params.toast) {
              checkIfToastParamIsValid(param);
            }

            checkIfParamIsDeprecated(param);
          }
        };

        var staticMethods = /*#__PURE__*/Object.freeze({
          isValidParameter: isValidParameter,
          isUpdatableParameter: isUpdatableParameter,
          isDeprecatedParameter: isDeprecatedParameter,
          argsToParams: argsToParams,
          isVisible: isVisible$1,
          clickConfirm: clickConfirm,
          clickDeny: clickDeny,
          clickCancel: clickCancel,
          getContainer: getContainer,
          getPopup: getPopup,
          getTitle: getTitle,
          getHtmlContainer: getHtmlContainer,
          getImage: getImage,
          getIcon: getIcon,
          getInputLabel: getInputLabel,
          getCloseButton: getCloseButton,
          getActions: getActions,
          getConfirmButton: getConfirmButton,
          getDenyButton: getDenyButton,
          getCancelButton: getCancelButton,
          getLoader: getLoader,
          getFooter: getFooter,
          getTimerProgressBar: getTimerProgressBar,
          getFocusableElements: getFocusableElements,
          getValidationMessage: getValidationMessage,
          isLoading: isLoading,
          fire: fire,
          mixin: mixin,
          showLoading: showLoading,
          enableLoading: showLoading,
          getTimerLeft: getTimerLeft,
          stopTimer: stopTimer,
          resumeTimer: resumeTimer,
          toggleTimer: toggleTimer,
          increaseTimer: increaseTimer,
          isTimerRunning: isTimerRunning,
          bindClickHandler: bindClickHandler
        });
        /**
         * Hides loader and shows back the button which was hidden by .showLoading()
         */

        function hideLoading() {
          // do nothing if popup is closed
          var innerParams = privateProps.innerParams.get(this);

          if (!innerParams) {
            return;
          }

          var domCache = privateProps.domCache.get(this);
          hide(domCache.loader);

          if (isToast()) {
            if (innerParams.icon) {
              show(getIcon());
            }
          } else {
            showRelatedButton(domCache);
          }

          removeClass([domCache.popup, domCache.actions], swalClasses.loading);
          domCache.popup.removeAttribute('aria-busy');
          domCache.popup.removeAttribute('data-loading');
          domCache.confirmButton.disabled = false;
          domCache.denyButton.disabled = false;
          domCache.cancelButton.disabled = false;
        }

        var showRelatedButton = function showRelatedButton(domCache) {
          var buttonToReplace = domCache.popup.getElementsByClassName(domCache.loader.getAttribute('data-button-to-replace'));

          if (buttonToReplace.length) {
            show(buttonToReplace[0], 'inline-block');
          } else if (allButtonsAreHidden()) {
            hide(domCache.actions);
          }
        };

        function getInput$1(instance) {
          var innerParams = privateProps.innerParams.get(instance || this);
          var domCache = privateProps.domCache.get(instance || this);

          if (!domCache) {
            return null;
          }

          return getInput(domCache.popup, innerParams.input);
        }

        var fixScrollbar = function fixScrollbar() {
          // for queues, do not do this more than once
          if (states.previousBodyPadding !== null) {
            return;
          } // if the body has overflow


          if (document.body.scrollHeight > window.innerHeight) {
            // add padding so the content doesn't shift after removal of scrollbar
            states.previousBodyPadding = parseInt(window.getComputedStyle(document.body).getPropertyValue('padding-right'));
            document.body.style.paddingRight = "".concat(states.previousBodyPadding + measureScrollbar(), "px");
          }
        };

        var undoScrollbar = function undoScrollbar() {
          if (states.previousBodyPadding !== null) {
            document.body.style.paddingRight = "".concat(states.previousBodyPadding, "px");
            states.previousBodyPadding = null;
          }
        };
        /* istanbul ignore file */


        var iOSfix = function iOSfix() {
          var iOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;

          if (iOS && !hasClass(document.body, swalClasses.iosfix)) {
            var offset = document.body.scrollTop;
            document.body.style.top = "".concat(offset * -1, "px");
            addClass(document.body, swalClasses.iosfix);
            lockBodyScroll();
            addBottomPaddingForTallPopups(); // #1948
          }
        };

        var addBottomPaddingForTallPopups = function addBottomPaddingForTallPopups() {
          var safari = !navigator.userAgent.match(/(CriOS|FxiOS|EdgiOS|YaBrowser|UCBrowser)/i);

          if (safari) {
            var bottomPanelHeight = 44;

            if (getPopup().scrollHeight > window.innerHeight - bottomPanelHeight) {
              getContainer().style.paddingBottom = "".concat(bottomPanelHeight, "px");
            }
          }
        };

        var lockBodyScroll = function lockBodyScroll() {
          // #1246
          var container = getContainer();
          var preventTouchMove;

          container.ontouchstart = function (e) {
            preventTouchMove = shouldPreventTouchMove(e);
          };

          container.ontouchmove = function (e) {
            if (preventTouchMove) {
              e.preventDefault();
              e.stopPropagation();
            }
          };
        };

        var shouldPreventTouchMove = function shouldPreventTouchMove(event) {
          var target = event.target;
          var container = getContainer();

          if (isStylys(event) || isZoom(event)) {
            return false;
          }

          if (target === container) {
            return true;
          }

          if (!isScrollable(container) && target.tagName !== 'INPUT' && // #1603
          target.tagName !== 'TEXTAREA' && // #2266
          !(isScrollable(getHtmlContainer()) && // #1944
          getHtmlContainer().contains(target))) {
            return true;
          }

          return false;
        };

        var isStylys = function isStylys(event) {
          // #1786
          return event.touches && event.touches.length && event.touches[0].touchType === 'stylus';
        };

        var isZoom = function isZoom(event) {
          // #1891
          return event.touches && event.touches.length > 1;
        };

        var undoIOSfix = function undoIOSfix() {
          if (hasClass(document.body, swalClasses.iosfix)) {
            var offset = parseInt(document.body.style.top, 10);
            removeClass(document.body, swalClasses.iosfix);
            document.body.style.top = '';
            document.body.scrollTop = offset * -1;
          }
        }; // Adding aria-hidden="true" to elements outside of the active modal dialog ensures that
        // elements not within the active modal dialog will not be surfaced if a user opens a screen
        // reader’s list of elements (headings, form controls, landmarks, etc.) in the document.


        var setAriaHidden = function setAriaHidden() {
          var bodyChildren = toArray(document.body.children);
          bodyChildren.forEach(function (el) {
            if (el === getContainer() || el.contains(getContainer())) {
              return;
            }

            if (el.hasAttribute('aria-hidden')) {
              el.setAttribute('data-previous-aria-hidden', el.getAttribute('aria-hidden'));
            }

            el.setAttribute('aria-hidden', 'true');
          });
        };

        var unsetAriaHidden = function unsetAriaHidden() {
          var bodyChildren = toArray(document.body.children);
          bodyChildren.forEach(function (el) {
            if (el.hasAttribute('data-previous-aria-hidden')) {
              el.setAttribute('aria-hidden', el.getAttribute('data-previous-aria-hidden'));
              el.removeAttribute('data-previous-aria-hidden');
            } else {
              el.removeAttribute('aria-hidden');
            }
          });
        };
        /**
         * This module containts `WeakMap`s for each effectively-"private  property" that a `Swal` has.
         * For example, to set the private property "foo" of `this` to "bar", you can `privateProps.foo.set(this, 'bar')`
         * This is the approach that Babel will probably take to implement private methods/fields
         *   https://github.com/tc39/proposal-private-methods
         *   https://github.com/babel/babel/pull/7555
         * Once we have the changes from that PR in Babel, and our core class fits reasonable in *one module*
         *   then we can use that language feature.
         */


        var privateMethods = {
          swalPromiseResolve: new WeakMap(),
          swalPromiseReject: new WeakMap()
        };
        /*
         * Instance method to close sweetAlert
         */

        function removePopupAndResetState(instance, container, returnFocus, didClose) {
          if (isToast()) {
            triggerDidCloseAndDispose(instance, didClose);
          } else {
            restoreActiveElement(returnFocus).then(function () {
              return triggerDidCloseAndDispose(instance, didClose);
            });
            globalState.keydownTarget.removeEventListener('keydown', globalState.keydownHandler, {
              capture: globalState.keydownListenerCapture
            });
            globalState.keydownHandlerAdded = false;
          }

          var isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent); // workaround for #2088
          // for some reason removing the container in Safari will scroll the document to bottom

          if (isSafari) {
            container.setAttribute('style', 'display:none !important');
            container.removeAttribute('class');
            container.innerHTML = '';
          } else {
            container.remove();
          }

          if (isModal()) {
            undoScrollbar();
            undoIOSfix();
            unsetAriaHidden();
          }

          removeBodyClasses();
        }

        function removeBodyClasses() {
          removeClass([document.documentElement, document.body], [swalClasses.shown, swalClasses['height-auto'], swalClasses['no-backdrop'], swalClasses['toast-shown']]);
        }

        function close(resolveValue) {
          resolveValue = prepareResolveValue(resolveValue);
          var swalPromiseResolve = privateMethods.swalPromiseResolve.get(this);
          var didClose = triggerClosePopup(this);

          if (this.isAwaitingPromise()) {
            // A swal awaiting for a promise (after a click on Confirm or Deny) cannot be dismissed anymore #2335
            if (!resolveValue.isDismissed) {
              handleAwaitingPromise(this);
              swalPromiseResolve(resolveValue);
            }
          } else if (didClose) {
            // Resolve Swal promise
            swalPromiseResolve(resolveValue);
          }
        }

        function isAwaitingPromise() {
          return !!privateProps.awaitingPromise.get(this);
        }

        var triggerClosePopup = function triggerClosePopup(instance) {
          var popup = getPopup();

          if (!popup) {
            return false;
          }

          var innerParams = privateProps.innerParams.get(instance);

          if (!innerParams || hasClass(popup, innerParams.hideClass.popup)) {
            return false;
          }

          removeClass(popup, innerParams.showClass.popup);
          addClass(popup, innerParams.hideClass.popup);
          var backdrop = getContainer();
          removeClass(backdrop, innerParams.showClass.backdrop);
          addClass(backdrop, innerParams.hideClass.backdrop);
          handlePopupAnimation(instance, popup, innerParams);
          return true;
        };

        function rejectPromise(error) {
          var rejectPromise = privateMethods.swalPromiseReject.get(this);
          handleAwaitingPromise(this);

          if (rejectPromise) {
            // Reject Swal promise
            rejectPromise(error);
          }
        }

        var handleAwaitingPromise = function handleAwaitingPromise(instance) {
          if (instance.isAwaitingPromise()) {
            privateProps.awaitingPromise["delete"](instance); // The instance might have been previously partly destroyed, we must resume the destroy process in this case #2335

            if (!privateProps.innerParams.get(instance)) {
              instance._destroy();
            }
          }
        };

        var prepareResolveValue = function prepareResolveValue(resolveValue) {
          // When user calls Swal.close()
          if (typeof resolveValue === 'undefined') {
            return {
              isConfirmed: false,
              isDenied: false,
              isDismissed: true
            };
          }

          return Object.assign({
            isConfirmed: false,
            isDenied: false,
            isDismissed: false
          }, resolveValue);
        };

        var handlePopupAnimation = function handlePopupAnimation(instance, popup, innerParams) {
          var container = getContainer(); // If animation is supported, animate

          var animationIsSupported = animationEndEvent && hasCssAnimation(popup);

          if (typeof innerParams.willClose === 'function') {
            innerParams.willClose(popup);
          }

          if (animationIsSupported) {
            animatePopup(instance, popup, container, innerParams.returnFocus, innerParams.didClose);
          } else {
            // Otherwise, remove immediately
            removePopupAndResetState(instance, container, innerParams.returnFocus, innerParams.didClose);
          }
        };

        var animatePopup = function animatePopup(instance, popup, container, returnFocus, didClose) {
          globalState.swalCloseEventFinishedCallback = removePopupAndResetState.bind(null, instance, container, returnFocus, didClose);
          popup.addEventListener(animationEndEvent, function (e) {
            if (e.target === popup) {
              globalState.swalCloseEventFinishedCallback();
              delete globalState.swalCloseEventFinishedCallback;
            }
          });
        };

        var triggerDidCloseAndDispose = function triggerDidCloseAndDispose(instance, didClose) {
          setTimeout(function () {
            if (typeof didClose === 'function') {
              didClose.bind(instance.params)();
            }

            instance._destroy();
          });
        };

        function setButtonsDisabled(instance, buttons, disabled) {
          var domCache = privateProps.domCache.get(instance);
          buttons.forEach(function (button) {
            domCache[button].disabled = disabled;
          });
        }

        function setInputDisabled(input, disabled) {
          if (!input) {
            return false;
          }

          if (input.type === 'radio') {
            var radiosContainer = input.parentNode.parentNode;
            var radios = radiosContainer.querySelectorAll('input');

            for (var i = 0; i < radios.length; i++) {
              radios[i].disabled = disabled;
            }
          } else {
            input.disabled = disabled;
          }
        }

        function enableButtons() {
          setButtonsDisabled(this, ['confirmButton', 'denyButton', 'cancelButton'], false);
        }

        function disableButtons() {
          setButtonsDisabled(this, ['confirmButton', 'denyButton', 'cancelButton'], true);
        }

        function enableInput() {
          return setInputDisabled(this.getInput(), false);
        }

        function disableInput() {
          return setInputDisabled(this.getInput(), true);
        }

        function showValidationMessage(error) {
          var domCache = privateProps.domCache.get(this);
          var params = privateProps.innerParams.get(this);
          setInnerHtml(domCache.validationMessage, error);
          domCache.validationMessage.className = swalClasses['validation-message'];

          if (params.customClass && params.customClass.validationMessage) {
            addClass(domCache.validationMessage, params.customClass.validationMessage);
          }

          show(domCache.validationMessage);
          var input = this.getInput();

          if (input) {
            input.setAttribute('aria-invalid', true);
            input.setAttribute('aria-describedby', swalClasses['validation-message']);
            focusInput(input);
            addClass(input, swalClasses.inputerror);
          }
        } // Hide block with validation message


        function resetValidationMessage$1() {
          var domCache = privateProps.domCache.get(this);

          if (domCache.validationMessage) {
            hide(domCache.validationMessage);
          }

          var input = this.getInput();

          if (input) {
            input.removeAttribute('aria-invalid');
            input.removeAttribute('aria-describedby');
            removeClass(input, swalClasses.inputerror);
          }
        }

        function getProgressSteps$1() {
          var domCache = privateProps.domCache.get(this);
          return domCache.progressSteps;
        }

        var Timer = /*#__PURE__*/function () {
          function Timer(callback, delay) {
            _classCallCheck(this, Timer);

            this.callback = callback;
            this.remaining = delay;
            this.running = false;
            this.start();
          }

          return _createClass(Timer, [{
            key: "start",
            value: function start() {
              if (!this.running) {
                this.running = true;
                this.started = new Date();
                this.id = setTimeout(this.callback, this.remaining);
              }

              return this.remaining;
            }
          }, {
            key: "stop",
            value: function stop() {
              if (this.running) {
                this.running = false;
                clearTimeout(this.id);
                this.remaining -= new Date() - this.started;
              }

              return this.remaining;
            }
          }, {
            key: "increase",
            value: function increase(n) {
              var running = this.running;

              if (running) {
                this.stop();
              }

              this.remaining += n;

              if (running) {
                this.start();
              }

              return this.remaining;
            }
          }, {
            key: "getTimerLeft",
            value: function getTimerLeft() {
              if (this.running) {
                this.stop();
                this.start();
              }

              return this.remaining;
            }
          }, {
            key: "isRunning",
            value: function isRunning() {
              return this.running;
            }
          }]);
        }();

        var defaultInputValidators = {
          email: function email(string, validationMessage) {
            return /^[a-zA-Z0-9.+_-]+@[a-zA-Z0-9.-]+\.[a-zA-Z0-9-]{2,24}$/.test(string) ? Promise.resolve() : Promise.resolve(validationMessage || 'Invalid email address');
          },
          url: function url(string, validationMessage) {
            // taken from https://stackoverflow.com/a/3809435 with a small change from #1306 and #2013
            return /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-z]{2,63}\b([-a-zA-Z0-9@:%_+.~#?&/=]*)$/.test(string) ? Promise.resolve() : Promise.resolve(validationMessage || 'Invalid URL');
          }
        };

        function setDefaultInputValidators(params) {
          // Use default `inputValidator` for supported input types if not provided
          if (!params.inputValidator) {
            Object.keys(defaultInputValidators).forEach(function (key) {
              if (params.input === key) {
                params.inputValidator = defaultInputValidators[key];
              }
            });
          }
        }

        function validateCustomTargetElement(params) {
          // Determine if the custom target element is valid
          if (!params.target || typeof params.target === 'string' && !document.querySelector(params.target) || typeof params.target !== 'string' && !params.target.appendChild) {
            warn('Target parameter is not valid, defaulting to "body"');
            params.target = 'body';
          }
        }
        /**
         * Set type, text and actions on popup
         *
         * @param params
         * @returns {boolean}
         */


        function setParameters(params) {
          setDefaultInputValidators(params); // showLoaderOnConfirm && preConfirm

          if (params.showLoaderOnConfirm && !params.preConfirm) {
            warn('showLoaderOnConfirm is set to true, but preConfirm is not defined.\n' + 'showLoaderOnConfirm should be used together with preConfirm, see usage example:\n' + 'https://sweetalert2.github.io/#ajax-request');
          }

          validateCustomTargetElement(params); // Replace newlines with <br> in title

          if (typeof params.title === 'string') {
            params.title = params.title.split('\n').join('<br />');
          }

          init(params);
        }

        var swalStringParams = ['swal-title', 'swal-html', 'swal-footer'];

        var getTemplateParams = function getTemplateParams(params) {
          var template = typeof params.template === 'string' ? document.querySelector(params.template) : params.template;

          if (!template) {
            return {};
          }

          var templateContent = template.content;
          showWarningsForElements(templateContent);
          var result = Object.assign(getSwalParams(templateContent), getSwalButtons(templateContent), getSwalImage(templateContent), getSwalIcon(templateContent), getSwalInput(templateContent), getSwalStringParams(templateContent, swalStringParams));
          return result;
        };

        var getSwalParams = function getSwalParams(templateContent) {
          var result = {};
          toArray(templateContent.querySelectorAll('swal-param')).forEach(function (param) {
            showWarningsForAttributes(param, ['name', 'value']);
            var paramName = param.getAttribute('name');
            var value = param.getAttribute('value');

            if (typeof defaultParams[paramName] === 'boolean' && value === 'false') {
              value = false;
            }

            if (typeof defaultParams[paramName] === 'object') {
              value = JSON.parse(value);
            }

            result[paramName] = value;
          });
          return result;
        };

        var getSwalButtons = function getSwalButtons(templateContent) {
          var result = {};
          toArray(templateContent.querySelectorAll('swal-button')).forEach(function (button) {
            showWarningsForAttributes(button, ['type', 'color', 'aria-label']);
            var type = button.getAttribute('type');
            result["".concat(type, "ButtonText")] = button.innerHTML;
            result["show".concat(capitalizeFirstLetter(type), "Button")] = true;

            if (button.hasAttribute('color')) {
              result["".concat(type, "ButtonColor")] = button.getAttribute('color');
            }

            if (button.hasAttribute('aria-label')) {
              result["".concat(type, "ButtonAriaLabel")] = button.getAttribute('aria-label');
            }
          });
          return result;
        };

        var getSwalImage = function getSwalImage(templateContent) {
          var result = {};
          var image = templateContent.querySelector('swal-image');

          if (image) {
            showWarningsForAttributes(image, ['src', 'width', 'height', 'alt']);

            if (image.hasAttribute('src')) {
              result.imageUrl = image.getAttribute('src');
            }

            if (image.hasAttribute('width')) {
              result.imageWidth = image.getAttribute('width');
            }

            if (image.hasAttribute('height')) {
              result.imageHeight = image.getAttribute('height');
            }

            if (image.hasAttribute('alt')) {
              result.imageAlt = image.getAttribute('alt');
            }
          }

          return result;
        };

        var getSwalIcon = function getSwalIcon(templateContent) {
          var result = {};
          var icon = templateContent.querySelector('swal-icon');

          if (icon) {
            showWarningsForAttributes(icon, ['type', 'color']);

            if (icon.hasAttribute('type')) {
              result.icon = icon.getAttribute('type');
            }

            if (icon.hasAttribute('color')) {
              result.iconColor = icon.getAttribute('color');
            }

            result.iconHtml = icon.innerHTML;
          }

          return result;
        };

        var getSwalInput = function getSwalInput(templateContent) {
          var result = {};
          var input = templateContent.querySelector('swal-input');

          if (input) {
            showWarningsForAttributes(input, ['type', 'label', 'placeholder', 'value']);
            result.input = input.getAttribute('type') || 'text';

            if (input.hasAttribute('label')) {
              result.inputLabel = input.getAttribute('label');
            }

            if (input.hasAttribute('placeholder')) {
              result.inputPlaceholder = input.getAttribute('placeholder');
            }

            if (input.hasAttribute('value')) {
              result.inputValue = input.getAttribute('value');
            }
          }

          var inputOptions = templateContent.querySelectorAll('swal-input-option');

          if (inputOptions.length) {
            result.inputOptions = {};
            toArray(inputOptions).forEach(function (option) {
              showWarningsForAttributes(option, ['value']);
              var optionValue = option.getAttribute('value');
              var optionName = option.innerHTML;
              result.inputOptions[optionValue] = optionName;
            });
          }

          return result;
        };

        var getSwalStringParams = function getSwalStringParams(templateContent, paramNames) {
          var result = {};

          for (var i in paramNames) {
            var paramName = paramNames[i];
            var tag = templateContent.querySelector(paramName);

            if (tag) {
              showWarningsForAttributes(tag, []);
              result[paramName.replace(/^swal-/, '')] = tag.innerHTML.trim();
            }
          }

          return result;
        };

        var showWarningsForElements = function showWarningsForElements(template) {
          var allowedElements = swalStringParams.concat(['swal-param', 'swal-button', 'swal-image', 'swal-icon', 'swal-input', 'swal-input-option']);
          toArray(template.children).forEach(function (el) {
            var tagName = el.tagName.toLowerCase();

            if (allowedElements.indexOf(tagName) === -1) {
              warn("Unrecognized element <".concat(tagName, ">"));
            }
          });
        };

        var showWarningsForAttributes = function showWarningsForAttributes(el, allowedAttributes) {
          toArray(el.attributes).forEach(function (attribute) {
            if (allowedAttributes.indexOf(attribute.name) === -1) {
              warn(["Unrecognized attribute \"".concat(attribute.name, "\" on <").concat(el.tagName.toLowerCase(), ">."), "".concat(allowedAttributes.length ? "Allowed attributes are: ".concat(allowedAttributes.join(', ')) : 'To set the value, use HTML within the element.')]);
            }
          });
        };

        var SHOW_CLASS_TIMEOUT = 10;
        /**
         * Open popup, add necessary classes and styles, fix scrollbar
         *
         * @param params
         */

        var openPopup = function openPopup(params) {
          var container = getContainer();
          var popup = getPopup();

          if (typeof params.willOpen === 'function') {
            params.willOpen(popup);
          }

          var bodyStyles = window.getComputedStyle(document.body);
          var initialBodyOverflow = bodyStyles.overflowY;
          addClasses$1(container, popup, params); // scrolling is 'hidden' until animation is done, after that 'auto'

          setTimeout(function () {
            setScrollingVisibility(container, popup);
          }, SHOW_CLASS_TIMEOUT);

          if (isModal()) {
            fixScrollContainer(container, params.scrollbarPadding, initialBodyOverflow);
            setAriaHidden();
          }

          if (!isToast() && !globalState.previousActiveElement) {
            globalState.previousActiveElement = document.activeElement;
          }

          if (typeof params.didOpen === 'function') {
            setTimeout(function () {
              return params.didOpen(popup);
            });
          }

          removeClass(container, swalClasses['no-transition']);
        };

        var swalOpenAnimationFinished = function swalOpenAnimationFinished(event) {
          var popup = getPopup();

          if (event.target !== popup) {
            return;
          }

          var container = getContainer();
          popup.removeEventListener(animationEndEvent, swalOpenAnimationFinished);
          container.style.overflowY = 'auto';
        };

        var setScrollingVisibility = function setScrollingVisibility(container, popup) {
          if (animationEndEvent && hasCssAnimation(popup)) {
            container.style.overflowY = 'hidden';
            popup.addEventListener(animationEndEvent, swalOpenAnimationFinished);
          } else {
            container.style.overflowY = 'auto';
          }
        };

        var fixScrollContainer = function fixScrollContainer(container, scrollbarPadding, initialBodyOverflow) {
          iOSfix();

          if (scrollbarPadding && initialBodyOverflow !== 'hidden') {
            fixScrollbar();
          } // sweetalert2/issues/1247


          setTimeout(function () {
            container.scrollTop = 0;
          });
        };

        var addClasses$1 = function addClasses$1(container, popup, params) {
          addClass(container, params.showClass.backdrop); // the workaround with setting/unsetting opacity is needed for #2019 and 2059

          popup.style.setProperty('opacity', '0', 'important');
          show(popup, 'grid');
          setTimeout(function () {
            // Animate popup right after showing it
            addClass(popup, params.showClass.popup); // and remove the opacity workaround

            popup.style.removeProperty('opacity');
          }, SHOW_CLASS_TIMEOUT); // 10ms in order to fix #2062

          addClass([document.documentElement, document.body], swalClasses.shown);

          if (params.heightAuto && params.backdrop && !params.toast) {
            addClass([document.documentElement, document.body], swalClasses['height-auto']);
          }
        };

        var handleInputOptionsAndValue = function handleInputOptionsAndValue(instance, params) {
          if (params.input === 'select' || params.input === 'radio') {
            handleInputOptions(instance, params);
          } else if (['text', 'email', 'number', 'tel', 'textarea'].includes(params.input) && (hasToPromiseFn(params.inputValue) || isPromise(params.inputValue))) {
            showLoading(getConfirmButton());
            handleInputValue(instance, params);
          }
        };

        var getInputValue = function getInputValue(instance, innerParams) {
          var input = instance.getInput();

          if (!input) {
            return null;
          }

          switch (innerParams.input) {
            case 'checkbox':
              return getCheckboxValue(input);

            case 'radio':
              return getRadioValue(input);

            case 'file':
              return getFileValue(input);

            default:
              return innerParams.inputAutoTrim ? input.value.trim() : input.value;
          }
        };

        var getCheckboxValue = function getCheckboxValue(input) {
          return input.checked ? 1 : 0;
        };

        var getRadioValue = function getRadioValue(input) {
          return input.checked ? input.value : null;
        };

        var getFileValue = function getFileValue(input) {
          return input.files.length ? input.getAttribute('multiple') !== null ? input.files : input.files[0] : null;
        };

        var handleInputOptions = function handleInputOptions(instance, params) {
          var popup = getPopup();

          var processInputOptions = function processInputOptions(inputOptions) {
            return populateInputOptions[params.input](popup, formatInputOptions(inputOptions), params);
          };

          if (hasToPromiseFn(params.inputOptions) || isPromise(params.inputOptions)) {
            showLoading(getConfirmButton());
            asPromise(params.inputOptions).then(function (inputOptions) {
              instance.hideLoading();
              processInputOptions(inputOptions);
            });
          } else if (typeof params.inputOptions === 'object') {
            processInputOptions(params.inputOptions);
          } else {
            error("Unexpected type of inputOptions! Expected object, Map or Promise, got ".concat(typeof params.inputOptions));
          }
        };

        var handleInputValue = function handleInputValue(instance, params) {
          var input = instance.getInput();
          hide(input);
          asPromise(params.inputValue).then(function (inputValue) {
            input.value = params.input === 'number' ? parseFloat(inputValue) || 0 : "".concat(inputValue);
            show(input);
            input.focus();
            instance.hideLoading();
          })["catch"](function (err) {
            error("Error in inputValue promise: ".concat(err));
            input.value = '';
            show(input);
            input.focus();
            instance.hideLoading();
          });
        };

        var populateInputOptions = {
          select: function select(popup, inputOptions, params) {
            var select = getChildByClass(popup, swalClasses.select);

            var renderOption = function renderOption(parent, optionLabel, optionValue) {
              var option = document.createElement('option');
              option.value = optionValue;
              setInnerHtml(option, optionLabel);
              option.selected = isSelected(optionValue, params.inputValue);
              parent.appendChild(option);
            };

            inputOptions.forEach(function (inputOption) {
              var optionValue = inputOption[0];
              var optionLabel = inputOption[1]; // <optgroup> spec:
              // https://www.w3.org/TR/html401/interact/forms.html#h-17.6
              // "...all OPTGROUP elements must be specified directly within a SELECT element (i.e., groups may not be nested)..."
              // check whether this is a <optgroup>

              if (Array.isArray(optionLabel)) {
                // if it is an array, then it is an <optgroup>
                var optgroup = document.createElement('optgroup');
                optgroup.label = optionValue;
                optgroup.disabled = false; // not configurable for now

                select.appendChild(optgroup);
                optionLabel.forEach(function (o) {
                  return renderOption(optgroup, o[1], o[0]);
                });
              } else {
                // case of <option>
                renderOption(select, optionLabel, optionValue);
              }
            });
            select.focus();
          },
          radio: function radio(popup, inputOptions, params) {
            var radio = getChildByClass(popup, swalClasses.radio);
            inputOptions.forEach(function (inputOption) {
              var radioValue = inputOption[0];
              var radioLabel = inputOption[1];
              var radioInput = document.createElement('input');
              var radioLabelElement = document.createElement('label');
              radioInput.type = 'radio';
              radioInput.name = swalClasses.radio;
              radioInput.value = radioValue;

              if (isSelected(radioValue, params.inputValue)) {
                radioInput.checked = true;
              }

              var label = document.createElement('span');
              setInnerHtml(label, radioLabel);
              label.className = swalClasses.label;
              radioLabelElement.appendChild(radioInput);
              radioLabelElement.appendChild(label);
              radio.appendChild(radioLabelElement);
            });
            var radios = radio.querySelectorAll('input');

            if (radios.length) {
              radios[0].focus();
            }
          }
        };
        /**
         * Converts `inputOptions` into an array of `[value, label]`s
         * @param inputOptions
         */

        var formatInputOptions = function formatInputOptions(inputOptions) {
          var result = [];

          if (typeof Map !== 'undefined' && inputOptions instanceof Map) {
            inputOptions.forEach(function (value, key) {
              var valueFormatted = value;

              if (typeof valueFormatted === 'object') {
                // case of <optgroup>
                valueFormatted = formatInputOptions(valueFormatted);
              }

              result.push([key, valueFormatted]);
            });
          } else {
            Object.keys(inputOptions).forEach(function (key) {
              var valueFormatted = inputOptions[key];

              if (typeof valueFormatted === 'object') {
                // case of <optgroup>
                valueFormatted = formatInputOptions(valueFormatted);
              }

              result.push([key, valueFormatted]);
            });
          }

          return result;
        };

        var isSelected = function isSelected(optionValue, inputValue) {
          return inputValue && inputValue.toString() === optionValue.toString();
        };

        var handleConfirmButtonClick = function handleConfirmButtonClick(instance) {
          var innerParams = privateProps.innerParams.get(instance);
          instance.disableButtons();

          if (innerParams.input) {
            handleConfirmOrDenyWithInput(instance, 'confirm');
          } else {
            confirm(instance, true);
          }
        };

        var handleDenyButtonClick = function handleDenyButtonClick(instance) {
          var innerParams = privateProps.innerParams.get(instance);
          instance.disableButtons();

          if (innerParams.returnInputValueOnDeny) {
            handleConfirmOrDenyWithInput(instance, 'deny');
          } else {
            deny(instance, false);
          }
        };

        var handleCancelButtonClick = function handleCancelButtonClick(instance, dismissWith) {
          instance.disableButtons();
          dismissWith(DismissReason.cancel);
        };

        var handleConfirmOrDenyWithInput = function handleConfirmOrDenyWithInput(instance, type
        /* 'confirm' | 'deny' */
        ) {
          var innerParams = privateProps.innerParams.get(instance);
          var inputValue = getInputValue(instance, innerParams);

          if (innerParams.inputValidator) {
            handleInputValidator(instance, inputValue, type);
          } else if (!instance.getInput().checkValidity()) {
            instance.enableButtons();
            instance.showValidationMessage(innerParams.validationMessage);
          } else if (type === 'deny') {
            deny(instance, inputValue);
          } else {
            confirm(instance, inputValue);
          }
        };

        var handleInputValidator = function handleInputValidator(instance, inputValue, type
        /* 'confirm' | 'deny' */
        ) {
          var innerParams = privateProps.innerParams.get(instance);
          instance.disableInput();
          var validationPromise = Promise.resolve().then(function () {
            return asPromise(innerParams.inputValidator(inputValue, innerParams.validationMessage));
          });
          validationPromise.then(function (validationMessage) {
            instance.enableButtons();
            instance.enableInput();

            if (validationMessage) {
              instance.showValidationMessage(validationMessage);
            } else if (type === 'deny') {
              deny(instance, inputValue);
            } else {
              confirm(instance, inputValue);
            }
          });
        };

        var deny = function deny(instance, value) {
          var innerParams = privateProps.innerParams.get(instance || undefined);

          if (innerParams.showLoaderOnDeny) {
            showLoading(getDenyButton());
          }

          if (innerParams.preDeny) {
            privateProps.awaitingPromise.set(instance || undefined, true); // Flagging the instance as awaiting a promise so it's own promise's reject/resolve methods doesnt get destroyed until the result from this preDeny's promise is received

            var preDenyPromise = Promise.resolve().then(function () {
              return asPromise(innerParams.preDeny(value, innerParams.validationMessage));
            });
            preDenyPromise.then(function (preDenyValue) {
              if (preDenyValue === false) {
                instance.hideLoading();
              } else {
                instance.closePopup({
                  isDenied: true,
                  value: typeof preDenyValue === 'undefined' ? value : preDenyValue
                });
              }
            })["catch"](function (error$$1) {
              return rejectWith(instance || undefined, error$$1);
            });
          } else {
            instance.closePopup({
              isDenied: true,
              value: value
            });
          }
        };

        var succeedWith = function succeedWith(instance, value) {
          instance.closePopup({
            isConfirmed: true,
            value: value
          });
        };

        var rejectWith = function rejectWith(instance, error$$1) {
          instance.rejectPromise(error$$1);
        };

        var confirm = function confirm(instance, value) {
          var innerParams = privateProps.innerParams.get(instance || undefined);

          if (innerParams.showLoaderOnConfirm) {
            showLoading();
          }

          if (innerParams.preConfirm) {
            instance.resetValidationMessage();
            privateProps.awaitingPromise.set(instance || undefined, true); // Flagging the instance as awaiting a promise so it's own promise's reject/resolve methods doesnt get destroyed until the result from this preConfirm's promise is received

            var preConfirmPromise = Promise.resolve().then(function () {
              return asPromise(innerParams.preConfirm(value, innerParams.validationMessage));
            });
            preConfirmPromise.then(function (preConfirmValue) {
              if (isVisible(getValidationMessage()) || preConfirmValue === false) {
                instance.hideLoading();
              } else {
                succeedWith(instance, typeof preConfirmValue === 'undefined' ? value : preConfirmValue);
              }
            })["catch"](function (error$$1) {
              return rejectWith(instance || undefined, error$$1);
            });
          } else {
            succeedWith(instance, value);
          }
        };

        var addKeydownHandler = function addKeydownHandler(instance, globalState, innerParams, dismissWith) {
          if (globalState.keydownTarget && globalState.keydownHandlerAdded) {
            globalState.keydownTarget.removeEventListener('keydown', globalState.keydownHandler, {
              capture: globalState.keydownListenerCapture
            });
            globalState.keydownHandlerAdded = false;
          }

          if (!innerParams.toast) {
            globalState.keydownHandler = function (e) {
              return keydownHandler(instance, e, dismissWith);
            };

            globalState.keydownTarget = innerParams.keydownListenerCapture ? window : getPopup();
            globalState.keydownListenerCapture = innerParams.keydownListenerCapture;
            globalState.keydownTarget.addEventListener('keydown', globalState.keydownHandler, {
              capture: globalState.keydownListenerCapture
            });
            globalState.keydownHandlerAdded = true;
          }
        }; // Focus handling


        var setFocus = function setFocus(innerParams, index, increment) {
          var focusableElements = getFocusableElements(); // search for visible elements and select the next possible match

          if (focusableElements.length) {
            index = index + increment; // rollover to first item

            if (index === focusableElements.length) {
              index = 0; // go to last item
            } else if (index === -1) {
              index = focusableElements.length - 1;
            }

            return focusableElements[index].focus();
          } // no visible focusable elements, focus the popup


          getPopup().focus();
        };

        var arrowKeysNextButton = ['ArrowRight', 'ArrowDown'];
        var arrowKeysPreviousButton = ['ArrowLeft', 'ArrowUp'];

        var keydownHandler = function keydownHandler(instance, e, dismissWith) {
          var innerParams = privateProps.innerParams.get(instance);

          if (!innerParams) {
            return; // This instance has already been destroyed
          }

          if (innerParams.stopKeydownPropagation) {
            e.stopPropagation();
          } // ENTER


          if (e.key === 'Enter') {
            handleEnter(instance, e, innerParams); // TAB
          } else if (e.key === 'Tab') {
            handleTab(e, innerParams); // ARROWS - switch focus between buttons
          } else if ([].concat(arrowKeysNextButton, arrowKeysPreviousButton).includes(e.key)) {
            handleArrows(e.key); // ESC
          } else if (e.key === 'Escape') {
            handleEsc(e, innerParams, dismissWith);
          }
        };

        var handleEnter = function handleEnter(instance, e, innerParams) {
          // #720 #721
          if (e.isComposing) {
            return;
          }

          if (e.target && instance.getInput() && e.target.outerHTML === instance.getInput().outerHTML) {
            if (['textarea', 'file'].includes(innerParams.input)) {
              return; // do not submit
            }

            clickConfirm();
            e.preventDefault();
          }
        };

        var handleTab = function handleTab(e, innerParams) {
          var targetElement = e.target;
          var focusableElements = getFocusableElements();
          var btnIndex = -1;

          for (var i = 0; i < focusableElements.length; i++) {
            if (targetElement === focusableElements[i]) {
              btnIndex = i;
              break;
            }
          }

          if (!e.shiftKey) {
            // Cycle to the next button
            setFocus(innerParams, btnIndex, 1);
          } else {
            // Cycle to the prev button
            setFocus(innerParams, btnIndex, -1);
          }

          e.stopPropagation();
          e.preventDefault();
        };

        var handleArrows = function handleArrows(key) {
          var confirmButton = getConfirmButton();
          var denyButton = getDenyButton();
          var cancelButton = getCancelButton();

          if (![confirmButton, denyButton, cancelButton].includes(document.activeElement)) {
            return;
          }

          var sibling = arrowKeysNextButton.includes(key) ? 'nextElementSibling' : 'previousElementSibling';
          var buttonToFocus = document.activeElement[sibling];

          if (buttonToFocus) {
            buttonToFocus.focus();
          }
        };

        var handleEsc = function handleEsc(e, innerParams, dismissWith) {
          if (callIfFunction(innerParams.allowEscapeKey)) {
            e.preventDefault();
            dismissWith(DismissReason.esc);
          }
        };

        var handlePopupClick = function handlePopupClick(instance, domCache, dismissWith) {
          var innerParams = privateProps.innerParams.get(instance);

          if (innerParams.toast) {
            handleToastClick(instance, domCache, dismissWith);
          } else {
            // Ignore click events that had mousedown on the popup but mouseup on the container
            // This can happen when the user drags a slider
            handleModalMousedown(domCache); // Ignore click events that had mousedown on the container but mouseup on the popup

            handleContainerMousedown(domCache);
            handleModalClick(instance, domCache, dismissWith);
          }
        };

        var handleToastClick = function handleToastClick(instance, domCache, dismissWith) {
          // Closing toast by internal click
          domCache.popup.onclick = function () {
            var innerParams = privateProps.innerParams.get(instance);

            if (innerParams.showConfirmButton || innerParams.showDenyButton || innerParams.showCancelButton || innerParams.showCloseButton || innerParams.timer || innerParams.input) {
              return;
            }

            dismissWith(DismissReason.close);
          };
        };

        var ignoreOutsideClick = false;

        var handleModalMousedown = function handleModalMousedown(domCache) {
          domCache.popup.onmousedown = function () {
            domCache.container.onmouseup = function (e) {
              domCache.container.onmouseup = undefined; // We only check if the mouseup target is the container because usually it doesn't
              // have any other direct children aside of the popup

              if (e.target === domCache.container) {
                ignoreOutsideClick = true;
              }
            };
          };
        };

        var handleContainerMousedown = function handleContainerMousedown(domCache) {
          domCache.container.onmousedown = function () {
            domCache.popup.onmouseup = function (e) {
              domCache.popup.onmouseup = undefined; // We also need to check if the mouseup target is a child of the popup

              if (e.target === domCache.popup || domCache.popup.contains(e.target)) {
                ignoreOutsideClick = true;
              }
            };
          };
        };

        var handleModalClick = function handleModalClick(instance, domCache, dismissWith) {
          domCache.container.onclick = function (e) {
            var innerParams = privateProps.innerParams.get(instance);

            if (ignoreOutsideClick) {
              ignoreOutsideClick = false;
              return;
            }

            if (e.target === domCache.container && callIfFunction(innerParams.allowOutsideClick)) {
              dismissWith(DismissReason.backdrop);
            }
          };
        };

        function _main(userParams) {
          var mixinParams = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
          showWarningsForParams(Object.assign({}, mixinParams, userParams));

          if (globalState.currentInstance) {
            globalState.currentInstance._destroy();

            if (isModal()) {
              unsetAriaHidden();
            }
          }

          globalState.currentInstance = this;
          var innerParams = prepareParams(userParams, mixinParams);
          setParameters(innerParams);
          Object.freeze(innerParams); // clear the previous timer

          if (globalState.timeout) {
            globalState.timeout.stop();
            delete globalState.timeout;
          } // clear the restore focus timeout


          clearTimeout(globalState.restoreFocusTimeout);
          var domCache = populateDomCache(this);
          render(this, innerParams);
          privateProps.innerParams.set(this, innerParams);
          return swalPromise(this, domCache, innerParams);
        }

        var prepareParams = function prepareParams(userParams, mixinParams) {
          var templateParams = getTemplateParams(userParams);
          var params = Object.assign({}, defaultParams, mixinParams, templateParams, userParams); // precedence is described in #2131

          params.showClass = Object.assign({}, defaultParams.showClass, params.showClass);
          params.hideClass = Object.assign({}, defaultParams.hideClass, params.hideClass);
          return params;
        };

        var swalPromise = function swalPromise(instance, domCache, innerParams) {
          return new Promise(function (resolve, reject) {
            // functions to handle all closings/dismissals
            var dismissWith = function dismissWith(dismiss) {
              instance.closePopup({
                isDismissed: true,
                dismiss: dismiss
              });
            };

            privateMethods.swalPromiseResolve.set(instance, resolve);
            privateMethods.swalPromiseReject.set(instance, reject);

            domCache.confirmButton.onclick = function () {
              return handleConfirmButtonClick(instance);
            };

            domCache.denyButton.onclick = function () {
              return handleDenyButtonClick(instance);
            };

            domCache.cancelButton.onclick = function () {
              return handleCancelButtonClick(instance, dismissWith);
            };

            domCache.closeButton.onclick = function () {
              return dismissWith(DismissReason.close);
            };

            handlePopupClick(instance, domCache, dismissWith);
            addKeydownHandler(instance, globalState, innerParams, dismissWith);
            handleInputOptionsAndValue(instance, innerParams);
            openPopup(innerParams);
            setupTimer(globalState, innerParams, dismissWith);
            initFocus(domCache, innerParams); // Scroll container to top on open (#1247, #1946)

            setTimeout(function () {
              domCache.container.scrollTop = 0;
            });
          });
        };

        var populateDomCache = function populateDomCache(instance) {
          var domCache = {
            popup: getPopup(),
            container: getContainer(),
            actions: getActions(),
            confirmButton: getConfirmButton(),
            denyButton: getDenyButton(),
            cancelButton: getCancelButton(),
            loader: getLoader(),
            closeButton: getCloseButton(),
            validationMessage: getValidationMessage(),
            progressSteps: getProgressSteps()
          };
          privateProps.domCache.set(instance, domCache);
          return domCache;
        };

        var setupTimer = function setupTimer(globalState$$1, innerParams, dismissWith) {
          var timerProgressBar = getTimerProgressBar();
          hide(timerProgressBar);

          if (innerParams.timer) {
            globalState$$1.timeout = new Timer(function () {
              dismissWith('timer');
              delete globalState$$1.timeout;
            }, innerParams.timer);

            if (innerParams.timerProgressBar) {
              show(timerProgressBar);
              setTimeout(function () {
                if (globalState$$1.timeout && globalState$$1.timeout.running) {
                  // timer can be already stopped or unset at this point
                  animateTimerProgressBar(innerParams.timer);
                }
              });
            }
          }
        };

        var initFocus = function initFocus(domCache, innerParams) {
          if (innerParams.toast) {
            return;
          }

          if (!callIfFunction(innerParams.allowEnterKey)) {
            return blurActiveElement();
          }

          if (!focusButton(domCache, innerParams)) {
            setFocus(innerParams, -1, 1);
          }
        };

        var focusButton = function focusButton(domCache, innerParams) {
          if (innerParams.focusDeny && isVisible(domCache.denyButton)) {
            domCache.denyButton.focus();
            return true;
          }

          if (innerParams.focusCancel && isVisible(domCache.cancelButton)) {
            domCache.cancelButton.focus();
            return true;
          }

          if (innerParams.focusConfirm && isVisible(domCache.confirmButton)) {
            domCache.confirmButton.focus();
            return true;
          }

          return false;
        };

        var blurActiveElement = function blurActiveElement() {
          if (document.activeElement && typeof document.activeElement.blur === 'function') {
            document.activeElement.blur();
          }
        };
        /**
         * Updates popup parameters.
         */


        function update(params) {
          var popup = getPopup();
          var innerParams = privateProps.innerParams.get(this);

          if (!popup || hasClass(popup, innerParams.hideClass.popup)) {
            return warn("You're trying to update the closed or closing popup, that won't work. Use the update() method in preConfirm parameter or show a new popup.");
          }

          var validUpdatableParams = {}; // assign valid params from `params` to `defaults`

          Object.keys(params).forEach(function (param) {
            if (Swal.isUpdatableParameter(param)) {
              validUpdatableParams[param] = params[param];
            } else {
              warn("Invalid parameter to update: \"".concat(param, "\". Updatable params are listed here: https://github.com/sweetalert2/sweetalert2/blob/master/src/utils/params.js\n\nIf you think this parameter should be updatable, request it here: https://github.com/sweetalert2/sweetalert2/issues/new?template=02_feature_request.md"));
            }
          });
          var updatedParams = Object.assign({}, innerParams, validUpdatableParams);
          render(this, updatedParams);
          privateProps.innerParams.set(this, updatedParams);
          Object.defineProperties(this, {
            params: {
              value: Object.assign({}, this.params, params),
              writable: false,
              enumerable: true
            }
          });
        }

        function _destroy() {
          var domCache = privateProps.domCache.get(this);
          var innerParams = privateProps.innerParams.get(this);

          if (!innerParams) {
            disposeWeakMaps(this); // The WeakMaps might have been partly destroyed, we must recall it to dispose any remaining weakmaps #2335

            return; // This instance has already been destroyed
          } // Check if there is another Swal closing


          if (domCache.popup && globalState.swalCloseEventFinishedCallback) {
            globalState.swalCloseEventFinishedCallback();
            delete globalState.swalCloseEventFinishedCallback;
          } // Check if there is a swal disposal defer timer


          if (globalState.deferDisposalTimer) {
            clearTimeout(globalState.deferDisposalTimer);
            delete globalState.deferDisposalTimer;
          }

          if (typeof innerParams.didDestroy === 'function') {
            innerParams.didDestroy();
          }

          disposeSwal(this);
        }

        var disposeSwal = function disposeSwal(instance) {
          disposeWeakMaps(instance); // Unset this.params so GC will dispose it (#1569)

          delete instance.params; // Unset globalState props so GC will dispose globalState (#1569)

          delete globalState.keydownHandler;
          delete globalState.keydownTarget; // Unset currentInstance

          delete globalState.currentInstance;
        };

        var disposeWeakMaps = function disposeWeakMaps(instance) {
          // If the current instance is awaiting a promise result, we keep the privateMethods to call them once the promise result is retreived #2335
          if (instance.isAwaitingPromise()) {
            unsetWeakMaps(privateProps, instance);
            privateProps.awaitingPromise.set(instance, true);
          } else {
            unsetWeakMaps(privateMethods, instance);
            unsetWeakMaps(privateProps, instance);
          }
        };

        var unsetWeakMaps = function unsetWeakMaps(obj, instance) {
          for (var i in obj) {
            obj[i]["delete"](instance);
          }
        };

        var instanceMethods = /*#__PURE__*/Object.freeze({
          hideLoading: hideLoading,
          disableLoading: hideLoading,
          getInput: getInput$1,
          close: close,
          isAwaitingPromise: isAwaitingPromise,
          rejectPromise: rejectPromise,
          closePopup: close,
          closeModal: close,
          closeToast: close,
          enableButtons: enableButtons,
          disableButtons: disableButtons,
          enableInput: enableInput,
          disableInput: disableInput,
          showValidationMessage: showValidationMessage,
          resetValidationMessage: resetValidationMessage$1,
          getProgressSteps: getProgressSteps$1,
          _main: _main,
          update: update,
          _destroy: _destroy
        });
        var currentInstance;

        var SweetAlert = /*#__PURE__*/function () {
          function SweetAlert() {
            _classCallCheck(this, SweetAlert);

            // Prevent run in Node env
            if (typeof window === 'undefined') {
              return;
            }

            currentInstance = this;

            for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
              args[_key2] = arguments[_key2];
            }

            var outerParams = Object.freeze(this.constructor.argsToParams(args));
            Object.defineProperties(this, {
              params: {
                value: outerParams,
                writable: false,
                enumerable: true,
                configurable: true
              }
            });

            var promise = this._main(this.params);

            privateProps.promise.set(this, promise);
          } // `catch` cannot be the name of a module export, so we define our thenable methods here instead


          return _createClass(SweetAlert, [{
            key: "then",
            value: function then(onFulfilled) {
              var promise = privateProps.promise.get(this);
              return promise.then(onFulfilled);
            }
          }, {
            key: "finally",
            value: function _finally(onFinally) {
              var promise = privateProps.promise.get(this);
              return promise["finally"](onFinally);
            }
          }]);
        }(); // Assign instance methods from src/instanceMethods/*.js to prototype


        Object.assign(SweetAlert.prototype, instanceMethods); // Assign static methods from src/staticMethods/*.js to constructor

        Object.assign(SweetAlert, staticMethods); // Proxy to instance methods to constructor, for now, for backwards compatibility

        Object.keys(instanceMethods).forEach(function (key) {
          SweetAlert[key] = function () {
            if (currentInstance) {
              var _currentInstance;

              return (_currentInstance = currentInstance)[key].apply(_currentInstance, arguments);
            }
          };
        });
        SweetAlert.DismissReason = DismissReason;
        SweetAlert.version = '11.1.9';
        var Swal = SweetAlert;
        Swal["default"] = Swal;
        return Swal;
      });

      if (typeof this !== 'undefined' && this.Sweetalert2) {
        this.swal = this.sweetAlert = this.Swal = this.SweetAlert = this.Sweetalert2;
      }
      /***/

    },

    /***/
    78805:
    /*!*************************************************************************************************************************!*\
      !*** ./src/app/@core/components/admission-candidate-agreement-detail/admission-candidate-agreement-detail.component.ts ***!
      \*************************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AdmissionCandidateAgreementDetailComponent": function AdmissionCandidateAgreementDetailComponent() {
          return (
            /* binding */
            _AdmissionCandidateAgreementDetailComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../data/code */
      93605);
      /* harmony import */


      var _data_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../data/page */
      63784);
      /* harmony import */


      var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! @swimlane/ngx-datatable */
      85297);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! rxjs/operators */
      37299);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! rxjs/operators */
      88561);
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! sweetalert2/dist/sweetalert2.js */
      13913);
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_2__);
      /* harmony import */


      var _api_admission_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../api/admission.service */
      78891);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! @ng-bootstrap/ng-bootstrap */
      72075);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../@theme/components/select-options/academic-year/academic-year.component */
      51266);
      /* harmony import */


      var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.component */
      23414);
      /* harmony import */


      var _select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../select-batch/select-batch.component */
      35860);
      /* harmony import */


      var _directives_column_hide_desktop_directive__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../../directives/column-hide-desktop.directive */
      3001);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);

      var _c0 = ["modalDetailAgreement"];
      var _c1 = ["tableAgreementSignatures"];
      var _c2 = ["modalRevisionHistory"];
      var _c3 = ["agreementContentCard"];

      function AdmissionCandidateAgreementDetailComponent_ng_template_0_span_23_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"]("(", ctx_r6.agreementSchoolLocations.length, ")");
        }
      }

      function AdmissionCandidateAgreementDetailComponent_ng_template_0_div_24_li_2_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "li");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var schoolLocation_r15 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", schoolLocation_r15.school_location_name, " ");
        }
      }

      function AdmissionCandidateAgreementDetailComponent_ng_template_0_div_24_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "ul");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](2, AdmissionCandidateAgreementDetailComponent_ng_template_0_div_24_li_2_Template, 2, 1, "li", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx_r7.agreementSchoolLocations);
        }
      }

      function AdmissionCandidateAgreementDetailComponent_ng_template_0_ng_template_25_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 33);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](2, 1, "other.menu_admission.agreement.list.school_location_not_set_up"), " ");
        }
      }

      function AdmissionCandidateAgreementDetailComponent_ng_template_0_div_71_Template(rf, ctx) {
        if (rf & 1) {
          var _r17 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "label", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](5, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "button", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function AdmissionCandidateAgreementDetailComponent_ng_template_0_div_71_Template_button_click_6_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r17);

            var ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

            return ctx_r16.openRevisionHistoryModal();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](7, "nb-icon", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate2"]("", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](4, 3, "other.menu_admission.agreement.detail.previous_changes"), " (", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](5, 5, "other.menu_admission.agreement.detail.revision"), ")");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 7, "other.menu_admission.agreement.detail.view_previous_changes"), " ");
        }
      }

      function AdmissionCandidateAgreementDetailComponent_ng_template_0_div_82_Template(rf, ctx) {
        if (rf & 1) {
          var _r19 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function AdmissionCandidateAgreementDetailComponent_ng_template_0_div_82_Template_div_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r19);

            var ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

            return ctx_r18.scrollToBottomAgreementContent();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](1, "nb-icon", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }
      }

      function AdmissionCandidateAgreementDetailComponent_ng_template_0_ng_container_83_ngx_datatable_column_27_ng_template_1_Template(rf, ctx) {
        if (rf & 1) {
          var _r30 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "a", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function AdmissionCandidateAgreementDetailComponent_ng_template_0_ng_container_83_ngx_datatable_column_27_ng_template_1_Template_a_click_0_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r30);

            var row_r27 = restoredCtx.row;

            var ctx_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](4);

            return ctx_r29.toggleExpandRowAgreementSignatures(row_r27);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var expanded_r28 = ctx.expanded;

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵclassProp"]("datatable-icon-right", !expanded_r28)("datatable-icon-down", expanded_r28);
        }
      }

      function AdmissionCandidateAgreementDetailComponent_ng_template_0_ng_container_83_ngx_datatable_column_27_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "ngx-datatable-column", 54);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](1, AdmissionCandidateAgreementDetailComponent_ng_template_0_ng_container_83_ngx_datatable_column_27_ng_template_1_Template, 1, 4, "ng-template", 50);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("resizeable", false)("sortable", false)("draggable", false)("flexGrow", 1)("canAutoResize", true);
        }
      }

      function AdmissionCandidateAgreementDetailComponent_ng_template_0_ng_container_83_ng_template_30_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r31 = ctx.row;

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](row_r31.candidate_name);
        }
      }

      function AdmissionCandidateAgreementDetailComponent_ng_template_0_ng_container_83_ng_template_33_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r33 = ctx.row;

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](row_r33.batch_name);
        }
      }

      function AdmissionCandidateAgreementDetailComponent_ng_template_0_ng_container_83_ng_template_36_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r35 = ctx.row;

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](row_r35.signature_user_name);
        }
      }

      function AdmissionCandidateAgreementDetailComponent_ng_template_0_ng_container_83_ng_template_39_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](2, "date");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r37 = ctx.row;

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind2"](2, 1, row_r37.agree_time, "dd LLLL yyyy H:m:s"));
        }
      }

      function AdmissionCandidateAgreementDetailComponent_ng_template_0_ng_container_83_Template(rf, ctx) {
        if (rf & 1) {
          var _r39 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](2, "div", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "div", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](4, "div", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "label", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](7, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](9, "skr-select-academic-year", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("academicYearChanged", function AdmissionCandidateAgreementDetailComponent_ng_template_0_ng_container_83_Template_skr_select_academic_year_academicYearChanged_9_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r39);

            var ctx_r38 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

            return ctx_r38.onChangeAcademicYear($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](10, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](11, "skr-select-school-level-and-location-filtered", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("schoolLevelAndLocationChanged", function AdmissionCandidateAgreementDetailComponent_ng_template_0_ng_container_83_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_11_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r39);

            var ctx_r40 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

            return ctx_r40.onChangeSchoolLevelAndLocation($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](12, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](13, "skr-select-batch", 42);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("batchChanged", function AdmissionCandidateAgreementDetailComponent_ng_template_0_ng_container_83_Template_skr_select_batch_batchChanged_13_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r39);

            var ctx_r41 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

            return ctx_r41.onChangeBatch($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](14, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](15, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](16, "nb-form-field");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](17, "input", 43);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("keyup.enter", function AdmissionCandidateAgreementDetailComponent_ng_template_0_ng_container_83_Template_input_keyup_enter_17_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r39);

            var ctx_r42 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

            return ctx_r42.searchCandidatesAgreementSignatures();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](18, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](19, "button", 44);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](20, "nb-icon", 45);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](21, "div", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](22, "div", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](23, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](24, "ngx-datatable", 46, 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("sort", function AdmissionCandidateAgreementDetailComponent_ng_template_0_ng_container_83_Template_ngx_datatable_sort_24_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r39);

            var ctx_r43 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

            return ctx_r43.setPageSortAgreementSignatures($event);
          })("page", function AdmissionCandidateAgreementDetailComponent_ng_template_0_ng_container_83_Template_ngx_datatable_page_24_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r39);

            var ctx_r44 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

            return ctx_r44.setPageAgreementSignatures(ctx_r44.agreementMasterId, $event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](26, " Column Templates ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](27, AdmissionCandidateAgreementDetailComponent_ng_template_0_ng_container_83_ngx_datatable_column_27_Template, 2, 5, "ngx-datatable-column", 48);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](28, "ngx-datatable-column", 49);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](29, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](30, AdmissionCandidateAgreementDetailComponent_ng_template_0_ng_container_83_ng_template_30_Template, 2, 1, "ng-template", 50);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](31, "ngx-datatable-column", 51);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](32, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](33, AdmissionCandidateAgreementDetailComponent_ng_template_0_ng_container_83_ng_template_33_Template, 2, 1, "ng-template", 50);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](34, "ngx-datatable-column", 52);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](35, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](36, AdmissionCandidateAgreementDetailComponent_ng_template_0_ng_container_83_ng_template_36_Template, 2, 1, "ng-template", 50);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](37, "ngx-datatable-column", 53);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](38, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](39, AdmissionCandidateAgreementDetailComponent_ng_template_0_ng_container_83_ng_template_39_Template, 3, 4, "ng-template", 50);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](7, 40, "other.menu_admission.agreement.list.candidates_agreed"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("usingLocalStorage", true)("localStorageName", "client.select_academic_year_agreement");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("isDisabled", !ctx_r13.paramForm.get("academic_year").value)("academicYear", ctx_r13.paramForm.get("academic_year").value)("usingLocalStorage", true)("localStorageName", "client.select_school_level_and_location_filtered_agreement");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("usingLocalStorage", true)("academicYear", ctx_r13.paramForm.controls["academic_year"].value)("isDisabled", !ctx_r13.paramForm.controls["school_location_id"].value)("schoolLevelId", ctx_r13.paramForm.controls["school_level_id"].value)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](14, 42, "other.menu_admission.test_schedule.add.all_registration_batch"))("isUsedForRead", true)("schoolLocationId", ctx_r13.paramForm.controls["school_location_id"].value)("usingLocalStorage", true)("localStorageName", "client.select_batch_agreement");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](18, 44, "other.menu_admission.batch.list.search"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("formControl", ctx_r13.searchAgreementSignatures);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("icon", "search-outline");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵattribute"]("aria-label", "search data  ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("rows", ctx_r13.rowsAgreementSignatures)("loadingIndicator", ctx_r13.loading.page_signature > 0)("headerHeight", 40)("scrollbarV", true)("scrollbarH", true)("footerHeight", 40)("rowHeight", 60)("externalPaging", true)("externalSorting", true)("sortType", ctx_r13.sortType.multi)("count", ctx_r13.pageParamAgreementSignatures.total_elements)("sorts", ctx_r13.pageParamAgreementSignatures.sorts);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](29, 46, "other.menu_admission.agreement.list.candidate_name"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("flexGrow", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](32, 48, "other.menu_admission.agreement.list.batch_name"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("flexGrow", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](35, 50, "other.menu_admission.agreement.list.signed_by"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("flexGrow", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](38, 52, "other.menu_admission.agreement.list.signed_at"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("flexGrow", 1);
        }
      }

      function AdmissionCandidateAgreementDetailComponent_ng_template_0_Template(rf, ctx) {
        if (rf & 1) {
          var _r46 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "h5", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "button", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function AdmissionCandidateAgreementDetailComponent_ng_template_0_Template_button_click_5_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r46);

            var ctx_r45 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

            return ctx_r45.closeModal();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "span", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, "\xD7");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](9, "div", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](10, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](11, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](12, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](13, "label", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](14);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](15, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](16, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](17);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](18, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](19, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](20, "label", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](21);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](22, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](23, AdmissionCandidateAgreementDetailComponent_ng_template_0_span_23_Template, 2, 1, "span", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](24, AdmissionCandidateAgreementDetailComponent_ng_template_0_div_24_Template, 3, 1, "div", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](25, AdmissionCandidateAgreementDetailComponent_ng_template_0_ng_template_25_Template, 3, 3, "ng-template", null, 16, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplateRefExtractor"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](27, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](28, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](29, "label", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](30);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](31, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](32, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](33);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](34, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](35, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](36, "label", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](37);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](38, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](39, "div", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function AdmissionCandidateAgreementDetailComponent_ng_template_0_Template_div_click_39_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r46);

            var ctx_r47 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

            return ctx_r47.scrollToCandidatesAgreed();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](40);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](41, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](42, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](43, "label", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](44);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](45, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](46, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](47);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](48, "date");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](49, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](50, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](51, "label", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](52);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](53, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](54, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](55);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](56, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](57, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](58, "label", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](59);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](60, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](61, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](62);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](63, "date");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](64, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](65, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](66, "label", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](67);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](68, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](69, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](70);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](71, AdmissionCandidateAgreementDetailComponent_ng_template_0_div_71_Template, 10, 9, "div", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](72, "div", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](73, "label", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](74);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](75, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](76, "div", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](77, "nb-card", 21, 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](79, "nb-card-body", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("scroll", function AdmissionCandidateAgreementDetailComponent_ng_template_0_Template_nb_card_body_scroll_79_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r46);

            var ctx_r48 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

            return ctx_r48.onAgreementContentScroll($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](80, "div", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](81, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](82, AdmissionCandidateAgreementDetailComponent_ng_template_0_div_82_Template, 2, 0, "div", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](83, AdmissionCandidateAgreementDetailComponent_ng_template_0_ng_container_83_Template, 40, 54, "ng-container", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](84, "div", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](85, "div", 28);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](86, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](87, "button", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function AdmissionCandidateAgreementDetailComponent_ng_template_0_Template_button_click_87_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r46);

            var ctx_r49 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

            return ctx_r49.closeModal();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](88, "nb-icon", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](89);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](90, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵreference"](26);

          var ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          var tmp_20_0;
          var tmp_22_0;

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("nbSpinner", ctx_r1.loading.view);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](4, 32, "other.menu_admission.agreement.list.agreement_detail"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](15, 34, "other.menu_admission.agreement.list.title"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r1.agreementCurrentDetail.agreement_title, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](22, 36, "other.menu_admission.agreement.list.school_locations"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r1.agreementSchoolLocations.length);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r1.agreementSchoolLocations.length)("ngIfElse", _r8);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](31, 38, "other.menu_admission.agreement.list.status"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r1.agreementCurrentDetail.agreement_active_status, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](38, 40, "other.menu_admission.agreement.list.signature_count"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstyleProp"]("cursor", ctx_r1.agreementCurrentDetail.signature_count > 0 ? "pointer" : "default")("color", ctx_r1.agreementCurrentDetail.signature_count > 0 ? "var(--primary-color)" : "inherit")("text-decoration", ctx_r1.agreementCurrentDetail.signature_count > 0 ? "underline" : "none");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r1.agreementCurrentDetail.signature_count, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](45, 42, "other.menu_admission.agreement.list.created_at"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind2"](48, 44, ctx_r1.agreementCurrentDetail.created_at, "dd LLLL yyyy H:m:s"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](53, 47, "other.menu_admission.agreement.list.created_by"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r1.agreementCurrentDetail.created_by_name, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](60, 49, "other.menu_admission.agreement.list.updated_at"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", (tmp_20_0 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind2"](63, 51, ctx_r1.agreementCurrentDetail.updated_at, "dd LLLL yyyy H:m:s")) !== null && tmp_20_0 !== undefined ? tmp_20_0 : "-", " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](68, 54, "other.menu_admission.agreement.list.updated_by"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", (tmp_22_0 = ctx_r1.agreementCurrentDetail.updated_by_name) !== null && tmp_22_0 !== undefined ? tmp_22_0 : "-", " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r1.agreementCurrentDetail.revision_histories && ctx_r1.agreementCurrentDetail.revision_histories.length > 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](75, 56, "other.menu_admission.agreement.list.content"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("innerHTML", ctx_r1.agreementCurrentDetail.agreement_content, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵsanitizeHtml"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r1.showScrollIndicator);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r1.agreementCurrentDetail.signature_count > 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](90, 58, "main.close"), " ");
        }
      }

      function AdmissionCandidateAgreementDetailComponent_ng_template_2_nb_accordion_item_10_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "nb-accordion-item", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "nb-accordion-item-header");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](4, "nb-accordion-item-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "div", 62);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](7, "label", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](9, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](10, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](12, "date");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](13, "div", 62);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](14, "label", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](15);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](16, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](17, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](18);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](19, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](20, "div", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](21, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](22, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](23, "h6", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](24);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](25, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](26, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](27, "div", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](28, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](29, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](30, "h8", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](31);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](32, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](33, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](34, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](35, "label", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](36);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](37, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](38, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](39);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](40, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](41, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](42, "label", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](43);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](44, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](45, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](46);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](47, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](48, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](49, "label", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](50);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](51, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](52, "nb-card");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](53, "nb-card-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](54, "div", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](55, "div", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](56, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](57, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](58, "h8", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](59);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](60, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](61, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](62, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](63, "label", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](64);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](65, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](66, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](67);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](68, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](69, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](70, "label", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](71);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](72, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](73, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](74);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](75, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](76, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](77, "label", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](78);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](79, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](80, "nb-card");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](81, "nb-card-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](82, "div", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var revision_r53 = ctx.$implicit;
          var i_r54 = ctx.index;

          var ctx_r52 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);

          var tmp_2_0;
          var tmp_4_0;

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](3, 21, "other.menu_admission.agreement.detail.revision"), " ", revision_r53.revision + 1, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](9, 23, "other.menu_admission.agreement.list.updated_at"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind2"](12, 25, (tmp_2_0 = ctx_r52.getAfterRevisionData(i_r54).updated_at) !== null && tmp_2_0 !== undefined ? tmp_2_0 : ctx_r52.getAfterRevisionData(i_r54).created_at, "dd MMM yyyy HH:mm:ss"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](16, 28, "other.menu_admission.agreement.list.updated_by"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", (tmp_4_0 = (tmp_4_0 = ctx_r52.getAfterRevisionData(i_r54).updated_by_name) !== null && tmp_4_0 !== undefined ? tmp_4_0 : ctx_r52.getAfterRevisionData(i_r54).created_by_name) !== null && tmp_4_0 !== undefined ? tmp_4_0 : "-", " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](25, 30, "other.menu_admission.agreement.detail.changes"), ": ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](32, 32, "other.menu_admission.agreement.detail.before"), ":");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](37, 34, "other.menu_admission.agreement.add.title"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](revision_r53.agreement_title);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](44, 36, "other.menu_admission.agreement.add.status"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r52.getAfterRevisionData(i_r54).agreement_active_status, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](51, 38, "other.menu_admission.agreement.list.content"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("innerHTML", revision_r53.agreement_content, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵsanitizeHtml"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](60, 40, "other.menu_admission.agreement.detail.after"), ":");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](65, 42, "other.menu_admission.agreement.add.title"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx_r52.getAfterRevisionData(i_r54).agreement_title);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](72, 44, "other.menu_admission.agreement.add.status"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r52.getAfterRevisionData(i_r54).agreement_active_status, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](79, 46, "other.menu_admission.agreement.list.content"));

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("innerHTML", ctx_r52.getAfterRevisionData(i_r54).agreement_content, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵsanitizeHtml"]);
        }
      }

      function AdmissionCandidateAgreementDetailComponent_ng_template_2_Template(rf, ctx) {
        if (rf & 1) {
          var _r56 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "h5", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "button", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function AdmissionCandidateAgreementDetailComponent_ng_template_2_Template_button_click_5_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r56);

            var d_r51 = restoredCtx.dismiss;
            return d_r51("dismiss");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "span", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, "\xD7");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "div", 58);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](9, "nb-accordion", 59);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](10, AdmissionCandidateAgreementDetailComponent_ng_template_2_nb_accordion_item_10_Template, 83, 48, "nb-accordion-item", 60);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](11, "div", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](12, "div", 28);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](13, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](14, "button", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function AdmissionCandidateAgreementDetailComponent_ng_template_2_Template_button_click_14_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r56);

            var d_r51 = restoredCtx.dismiss;
            return d_r51("dismiss");
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](15, "nb-icon", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](16);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](17, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](4, 3, "other.menu_admission.agreement.detail.previous_changes"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](7);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx_r3.agreementCurrentDetail.revision_histories);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](17, 5, "main.close"), " ");
        }
      }

      var _AdmissionCandidateAgreementDetailComponent = /*#__PURE__*/function () {
        function _AdmissionCandidateAgreementDetailComponent(admissionService, toastr, ref, modal) {
          _classCallCheck(this, _AdmissionCandidateAgreementDetailComponent);

          this.admissionService = admissionService;
          this.toastr = toastr;
          this.ref = ref;
          this.modal = modal;
          this.agreementMasterId = null;
          this.open = false;
          this.close = new _angular_core__WEBPACK_IMPORTED_MODULE_8__.EventEmitter();
          this.loadingComplete = new _angular_core__WEBPACK_IMPORTED_MODULE_8__.EventEmitter();
          this.pageParamAgreementSignatures = new _data_page__WEBPACK_IMPORTED_MODULE_1__.PageParam({
            sorts: [{
              prop: 'candidate_name',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_9__.SortDirection.asc
            }, {
              prop: 'batch_name',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_9__.SortDirection.asc
            }, {
              prop: 'signature_user_name',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_9__.SortDirection.asc
            }, {
              prop: 'agree_time',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_9__.SortDirection.asc
            }]
          });
          this.loading = {
            view: false,
            page_signature: 0
          };
          this.subscription = {
            searchAgreementSignatures: null
          };
          this.error = null;
          this.rowsAgreementSignatures = [];
          this.cacheAgreementSignatures = [];
          this.sortType = _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_9__.SortType;
          this.searchAgreementSignatures = new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null);
          this.agreementCurrentDetail = {};
          this.agreementSchoolLocations = [];
          this.datatableAgreementSignaturesHide = false;
          this.showScrollIndicator = false;
        }

        return _createClass(_AdmissionCandidateAgreementDetailComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.initParamsForm();
          }
        }, {
          key: "ngOnChanges",
          value: function ngOnChanges(changes) {
            if (changes.open || changes.agreementMasterId) {
              if (this.open === true && this.agreementMasterId) {
                this.loadAgreementDetail();
              }
            }
          }
        }, {
          key: "initParamsForm",
          value: function initParamsForm() {
            this.paramForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormGroup({
              academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
              school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
              school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null),
              batch_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControl(null)
            });
          }
        }, {
          key: "onChangeAcademicYear",
          value: function onChangeAcademicYear(item) {
            this.paramForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);
            this.paramForm.controls['school_location_id'].setValue(null);
            this.paramForm.controls['school_level_id'].setValue(null);
            this.paramForm.controls['batch_id'].setValue(null);
            this.setPageAgreementSignatures(this.agreementMasterId, null, true);
            this.ref.detectChanges();
          }
        }, {
          key: "onChangeSchoolLevelAndLocation",
          value: function onChangeSchoolLevelAndLocation(item) {
            this.paramForm.controls['school_location_id'].markAsTouched();
            this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
            this.paramForm.controls['school_level_id'].markAsTouched();
            this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
            this.paramForm.controls['batch_id'].setValue(null);
            this.setPageAgreementSignatures(this.agreementMasterId, null, true);
          }
        }, {
          key: "onChangeBatch",
          value: function onChangeBatch(item) {
            this.paramForm.controls['batch_id'].setValue(item ? item.batch_id : null);
            this.setPageAgreementSignatures(this.agreementMasterId, null, true);
          }
        }, {
          key: "loadAgreementDetail",
          value: function loadAgreementDetail() {
            var _this2 = this;

            this.loading.view = true;
            this.searchCandidatesAgreementSignatures();
            this.ref.detectChanges();
            this.admissionService.loadAgreementMasterDetail(this.agreementMasterId).subscribe(function (response) {
              if (response.status) {
                _this2.loading.view = false;
                _this2.agreementCurrentDetail = response.data;
                _this2.agreementSchoolLocations = (response.data.school_locations || []).slice().sort(function (a, b) {
                  return a.school_location_name.localeCompare(b.school_location_name);
                });

                _this2.loadingComplete.emit(true);

                _this2.initModal();
              } else {
                _this2.loading.view = false;
                _this2.agreementCurrentDetail = null;

                _this2.loadingComplete.emit(true);

                if (response.data && response.data.pop_up) {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_2___default().fire({
                    title: 'Error!',
                    text: response.message,
                    icon: 'warning',
                    confirmButtonColor: '#3085d6',
                    confirmButtonText: 'OK',
                    allowOutsideClick: false
                  });
                } else {
                  _this2.toastr.danger(response.message, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                }
              }

              _this2.ref.detectChanges();
            }, function (err) {
              _this2.toastr.danger(_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this2.loading.view = false;

              _this2.loadingComplete.emit(true);

              _this2.ref.detectChanges();
            });
            this.setPageAgreementSignatures(this.agreementMasterId, null, true);
          }
        }, {
          key: "initModal",
          value: function initModal() {
            var _this3 = this;

            this.modalRef = this.modal.open(this.modalDetailAgreement, {
              size: 'xl',
              centered: true,
              backdrop: 'static',
              keyboard: false
            }); // Check scroll state after modal is rendered

            setTimeout(function () {
              _this3.checkScrollState();
            }, 300);
          }
        }, {
          key: "checkScrollState",
          value: function checkScrollState() {
            var agreementCard = document.querySelector('.agreement-content-card nb-card-body');

            if (agreementCard) {
              var isScrollable = agreementCard.scrollHeight > agreementCard.clientHeight + 5;
              var scrolledToBottom = Math.abs(agreementCard.scrollHeight - agreementCard.scrollTop - agreementCard.clientHeight) <= 5;

              if (isScrollable && !scrolledToBottom) {
                this.showScrollIndicator = true;
              } else {
                this.showScrollIndicator = false;
              }

              this.ref.detectChanges();
            }
          }
        }, {
          key: "onAgreementContentScroll",
          value: function onAgreementContentScroll(event) {
            var target = event.target;
            var scrolledToBottom = Math.abs(target.scrollHeight - target.scrollTop - target.clientHeight) <= 5;

            if (scrolledToBottom) {
              this.showScrollIndicator = false;
            } else {
              var isScrollable = target.scrollHeight > target.clientHeight + 5;
              this.showScrollIndicator = isScrollable;
            }

            this.ref.detectChanges();
          }
        }, {
          key: "closeModal",
          value: function closeModal() {
            this.modal.dismissAll();
            this.close.emit(true);
          }
        }, {
          key: "searchCandidatesAgreementSignatures",
          value: function searchCandidatesAgreementSignatures() {
            var _this4 = this;

            if (this.subscription.searchAgreementSignatures) {
              this.subscription.searchAgreementSignatures.unsubscribe();
            }

            this.subscription.searchAgreementSignatures = this.searchAgreementSignatures.valueChanges.pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_11__.debounceTime)(1000)).subscribe(function (res) {
              _this4.setPageAgreementSignatures(_this4.agreementMasterId, null, true);
            });
          }
        }, {
          key: "toggleExpandRowAgreementSignatures",
          value: function toggleExpandRowAgreementSignatures(row) {
            this.tableAgreementSignatures.rowDetail.toggleExpandRow(row);
          }
        }, {
          key: "getAgreementSignaturesDetail",
          value: function getAgreementSignaturesDetail(agreementMasterId) {
            var _this5 = this;

            try {
              return this.admissionService.loadAgreementSignaturesDetail(agreementMasterId, Object.assign(Object.assign({}, _data_page__WEBPACK_IMPORTED_MODULE_1__.PageParam.encode(this.pageParamAgreementSignatures)), {
                academic_year: this.paramForm.value.academic_year || null,
                school_level_id: this.paramForm.value.school_level_id || null,
                school_location_id: this.paramForm.value.school_location_id || null,
                batch_id: this.paramForm.value.batch_id || null,
                search: this.searchAgreementSignatures.value,
                agreement_master_id: agreementMasterId
              })).pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_12__.map)(function (i) {
                if (i.status) {
                  return {
                    data: i.data,
                    page: {
                      offset: i.meta.page.offset,
                      size: i.meta.page.size,
                      page_number: i.meta.page.page_number,
                      total_elements: i.meta.page.total_elements
                    }
                  };
                } else {
                  _this5.error = i.message;

                  _this5.toastr.danger(i.message, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                }
              }));
            } catch (err) {
              this.toastr.danger(_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            }
          }
        }, {
          key: "setPageAgreementSignatures",
          value: function setPageAgreementSignatures(agreementMasterId) {
            var _this6 = this;

            var pageInfo = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
            var reset = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;

            var _a;

            if (!agreementMasterId) {
              return;
            }

            if (reset) {
              this.datatableAgreementSignaturesHide = true;
              this.loading.page_signature = 0; // reset Page

              pageInfo = this.pageParamAgreementSignatures.resetPage((_a = this.tableAgreementSignatures) === null || _a === void 0 ? void 0 : _a.pageSize);
              this.rowsAgreementSignatures = [];
              this.cacheAgreementSignatures = [];
            } // current page number is determined by last call to setPage


            this.pageParamAgreementSignatures.fromPageInfo(pageInfo);
            var tempRows = this.rowsAgreementSignatures.slice(this.pageParamAgreementSignatures.offset, this.pageParamAgreementSignatures.size * (this.pageParamAgreementSignatures.page_number + 1));

            if (tempRows.some(function (value) {
              return !value;
            }) && this.loading.page_signature === 0) {
              this.cacheAgreementSignatures[this.pageParamAgreementSignatures.page_number] = false;
            } // don't load same data twice


            if (this.cacheAgreementSignatures[this.pageParamAgreementSignatures.page_number]) {
              return;
            }

            this.cacheAgreementSignatures[this.pageParamAgreementSignatures.page_number] = true; // counter of pages loading

            this.loading.page_signature++;
            this.ref.detectChanges();
            this.getAgreementSignaturesDetail(agreementMasterId).subscribe(function (pagedData) {
              if (!pagedData) {
                _this6.loading.page_signature--;

                _this6.ref.detectChanges();

                return;
              } // update total count


              _this6.pageParamAgreementSignatures.total_elements = pagedData.page.total_elements; // create array to store data if missing

              if (!_this6.rowsAgreementSignatures || _this6.rowsAgreementSignatures.length === 0) {
                // length should be total count
                _this6.rowsAgreementSignatures = new Array(pagedData.page.total_elements || 0);
              } // calc starting index


              var start = pagedData.page.offset - pagedData.page.size; // add new items in correct position

              var rows = _toConsumableArray(_this6.rowsAgreementSignatures); // Insert new rows into correct position


              rows.splice.apply(rows, [start, pagedData.page.size].concat(_toConsumableArray(pagedData.data))); // Set rows to our new rows for display

              _this6.rowsAgreementSignatures = rows;
              _this6.loading.page_signature--;
              _this6.datatableAgreementSignaturesHide = false; // detect changes

              _this6.ref.detectChanges();
            }, function (error) {
              _this6.datatableAgreementSignaturesHide = false;
              _this6.cacheAgreementSignatures[_this6.pageParamAgreementSignatures.page_number] = false;
              _this6.loading.page_signature--; // detect changes

              _this6.ref.detectChanges();
            });
          }
        }, {
          key: "setPageSortAgreementSignatures",
          value: function setPageSortAgreementSignatures($event) {
            if (!$event) {
              return;
            } // set sorting


            this.pageParamAgreementSignatures.sorts = $event.sorts; // get data & reset page

            this.setPageAgreementSignatures(this.agreementMasterId, null, true);
          }
        }, {
          key: "scrollToCandidatesAgreed",
          value: function scrollToCandidatesAgreed() {
            if (this.agreementCurrentDetail.signature_count > 0) {
              var element = document.getElementById('candidatesAgreedSection');

              if (element) {
                setTimeout(function () {
                  element.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                  });
                }, 10);
              }
            }
          }
        }, {
          key: "scrollToBottomAgreementContent",
          value: function scrollToBottomAgreementContent() {
            var _this7 = this;

            var agreementCard = document.querySelector('.agreement-content-card nb-card-body');

            if (agreementCard) {
              // Scroll to the very bottom of agreement content card
              setTimeout(function () {
                agreementCard.scrollTo({
                  top: agreementCard.scrollHeight,
                  behavior: 'smooth'
                }); // After scroll completes, check scroll state to update indicator

                setTimeout(function () {
                  _this7.checkScrollState();
                }, 500);
              }, 10);
            }
          }
        }, {
          key: "openRevisionHistoryModal",
          value: function openRevisionHistoryModal() {
            this.modalRevisionRef = this.modal.open(this.modalRevisionHistory, {
              size: 'xl',
              centered: true,
              backdrop: 'static',
              keyboard: false
            });
          }
        }, {
          key: "getAfterRevisionData",
          value: function getAfterRevisionData(index) {
            // revision_histories is now sorted from smallest to largest
            // So the "after" data is the next revision (index + 1)
            // If this is the last item, the "after" data is the current agreement detail
            if (index === this.agreementCurrentDetail.revision_histories.length - 1) {
              return {
                agreement_title: this.agreementCurrentDetail.agreement_title,
                agreement_content: this.agreementCurrentDetail.agreement_content,
                agreement_active_status: this.agreementCurrentDetail.agreement_active_status,
                updated_at: this.agreementCurrentDetail.updated_at,
                updated_by_name: this.agreementCurrentDetail.updated_by_name
              };
            } // Otherwise, the "after" data is the next revision (index + 1)


            var afterRevision = this.agreementCurrentDetail.revision_histories[index + 1];
            return {
              agreement_title: afterRevision.agreement_title,
              agreement_content: afterRevision.agreement_content,
              agreement_active_status: afterRevision.agreement_active_status,
              updated_at: afterRevision.updated_at,
              updated_by_name: afterRevision.updated_by_name
            };
          }
        }]);
      }();

      _AdmissionCandidateAgreementDetailComponent.ɵfac = function AdmissionCandidateAgreementDetailComponent_Factory(t) {
        return new (t || _AdmissionCandidateAgreementDetailComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_api_admission_service__WEBPACK_IMPORTED_MODULE_3__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_8__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_14__.NgbModal));
      };

      _AdmissionCandidateAgreementDetailComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineComponent"]({
        type: _AdmissionCandidateAgreementDetailComponent,
        selectors: [["skr-admission-candidate-agreement-detail"]],
        viewQuery: function AdmissionCandidateAgreementDetailComponent_Query(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵviewQuery"](_c0, 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵviewQuery"](_c1, 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵviewQuery"](_c2, 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵviewQuery"](_c3, 5);
          }

          if (rf & 2) {
            var _t;

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵloadQuery"]()) && (ctx.modalDetailAgreement = _t.first);
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵloadQuery"]()) && (ctx.tableAgreementSignatures = _t.first);
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵloadQuery"]()) && (ctx.modalRevisionHistory = _t.first);
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵloadQuery"]()) && (ctx.agreementContentCard = _t.first);
          }
        },
        hostBindings: function AdmissionCandidateAgreementDetailComponent_HostBindings(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("resize", function AdmissionCandidateAgreementDetailComponent_resize_HostBindingHandler() {
              return ctx.checkScrollState();
            }, false, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresolveWindow"]);
          }
        },
        inputs: {
          agreementMasterId: "agreementMasterId",
          open: "open"
        },
        outputs: {
          close: "close",
          loadingComplete: "loadingComplete"
        },
        features: [_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵNgOnChangesFeature"]],
        decls: 4,
        vars: 0,
        consts: [["modalDetailAgreement", ""], ["modalRevisionHistory", ""], ["nbSpinnerSize", "giant", 1, "modal-content", 3, "nbSpinner"], [1, "modal-header"], [1, "font-weight-bold"], ["aria-label", "Close", "type", "button", 1, "close", 3, "click"], ["aria-hidden", "true"], [1, "modal-body"], [1, "row"], [1, "col-md-3"], [1, "row", "form-group"], [1, "col-md-12"], [1, "label"], ["id", "agreement-school-locations-label", 1, "label"], [4, "ngIf"], ["class", "agreement-school-locations", "tabindex", "0", "role", "region", "aria-labelledby", "agreement-school-locations-label", 4, "ngIf", "ngIfElse"], ["schoolLocationsNotSetUp", ""], [3, "click"], ["class", "row form-group", 4, "ngIf"], [1, "col-md-9", "form-group", "agreement-content-column"], [1, "agreement-content-viewport"], [1, "agreement-content-card"], ["agreementContentCard", ""], [3, "scroll"], [3, "innerHTML"], ["id", "agreementContentBottom"], ["class", "scroll-indicator", 3, "click", 4, "ngIf"], [1, "modal-footer"], [1, "row", "float-right"], ["nbButton", "", "status", "info", 3, "click"], ["icon", "close-outline"], ["tabindex", "0", "role", "region", "aria-labelledby", "agreement-school-locations-label", 1, "agreement-school-locations"], [4, "ngFor", "ngForOf"], [1, "text-warning"], ["icon", "clock-outline"], [1, "scroll-indicator", 3, "click"], ["icon", "arrow-downward-outline"], [1, "col-md-12", 2, "border-bottom", "2px solid #e4e9f2"], ["id", "candidatesAgreedSection", 1, "row", "form-group"], [1, "col-md-12", "form-group"], [3, "usingLocalStorage", "localStorageName", "academicYearChanged"], [3, "isDisabled", "academicYear", "usingLocalStorage", "localStorageName", "schoolLevelAndLocationChanged"], [3, "usingLocalStorage", "academicYear", "isDisabled", "schoolLevelId", "placeholder", "isUsedForRead", "schoolLocationId", "localStorageName", "batchChanged"], ["type", "text", "fullWidth", "", "nbInput", "", 3, "formControl", "placeholder", "keyup.enter"], ["nbSuffix", "", "nbButton", "", "ghost", ""], ["pack", "eva", 3, "icon"], ["columnMode", "force", 1, "material", "expandable", 3, "rows", "loadingIndicator", "headerHeight", "scrollbarV", "scrollbarH", "footerHeight", "rowHeight", "externalPaging", "externalSorting", "sortType", "count", "sorts", "sort", "page"], ["tableAgreementSignatures", ""], ["width", "50", 3, "resizeable", "sortable", "draggable", "flexGrow", "canAutoResize", 4, "skrColumnHideDesktop"], ["prop", "candidate_name", "sortable", "false", "width", "220", "canAutoResize", "true", 3, "name", "flexGrow"], ["ngx-datatable-cell-template", ""], ["prop", "batch_name", "sortable", "true", "width", "200", "canAutoResize", "true", 3, "name", "flexGrow"], ["prop", "signature_user_name", "sortable", "true", "width", "130", "canAutoResize", "true", 3, "name", "flexGrow"], ["prop", "agree_time", "sortable", "true", "width", "230", "canAutoResize", "true", 3, "name", "flexGrow"], ["width", "50", 3, "resizeable", "sortable", "draggable", "flexGrow", "canAutoResize"], ["title", "Expand/Collapse Row", 1, "desktop-hidden", "cursor-pointer", 3, "click"], [1, "text-wrap", 2, "white-space", "normal", "word-wrap", "break-word"], [1, "modal-content", "revision-history-modal"], [1, "modal-body", "revision-history-body"], [1, "revision-accordion"], ["class", "revision-accordion-item", 4, "ngFor", "ngForOf"], [1, "revision-accordion-item"], [1, "col-md-6"], [1, "font-weight-bold", 2, "margin", "0"], [1, "col-md-6", "form-group"]],
        template: function AdmissionCandidateAgreementDetailComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](0, AdmissionCandidateAgreementDetailComponent_ng_template_0_Template, 91, 60, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplateRefExtractor"]);

            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](2, AdmissionCandidateAgreementDetailComponent_ng_template_2_Template, 18, 7, "ng-template", null, 1, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplateRefExtractor"]);
          }
        },
        directives: [_nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbSpinnerDirective, _angular_common__WEBPACK_IMPORTED_MODULE_15__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbCardBodyComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbIconComponent, _angular_common__WEBPACK_IMPORTED_MODULE_15__.NgForOf, _theme_components_select_options_academic_year_academic_year_component__WEBPACK_IMPORTED_MODULE_4__.AcademicYearComponent, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_5__.SchoolLevelAndLocationFilteredComponent, _select_batch_select_batch_component__WEBPACK_IMPORTED_MODULE_6__.SelectBatchComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbFormFieldComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControlDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbSuffixDirective, _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_9__.DatatableComponent, _directives_column_hide_desktop_directive__WEBPACK_IMPORTED_MODULE_7__.ColumnHideDesktopDirective, _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_9__.DataTableColumnDirective, _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_9__.DataTableColumnCellDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbAccordionComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbAccordionItemComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbAccordionItemHeaderComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbAccordionItemBodyComponent],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__.TranslatePipe, _angular_common__WEBPACK_IMPORTED_MODULE_15__.DatePipe],
        styles: ["ngx-datatable[_ngcontent-%COMP%] {\n  min-height: 10rem;\n  height: calc(100vh - 4 * 5.5rem);\n}\n\n.ngx-datatable.scroll-vertical[_ngcontent-%COMP%]   .datatable-body[_ngcontent-%COMP%] {\n  overflow-x: hidden;\n}\n\n.ngx-datatable.fixed-header[_ngcontent-%COMP%]   .datatable-header[_ngcontent-%COMP%]   .datatable-header-inner[_ngcontent-%COMP%]   .datatable-header-cell[_ngcontent-%COMP%] {\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  white-space: normal !important;\n  text-align: center !important;\n  vertical-align: middle !important;\n}\n\n.agreement-content-column[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n\n.agreement-content-viewport[_ngcontent-%COMP%] {\n  position: relative;\n  height: 70vh;\n  min-height: 0;\n}\n\n.agreement-content-card[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  margin: 0;\n  min-height: 0;\n  overflow: hidden;\n}\n\n.agreement-content-card[_ngcontent-%COMP%]   nb-card-body[_ngcontent-%COMP%] {\n  min-height: 0;\n  overflow-y: auto;\n  padding-bottom: 5rem;\n}\n\n@media (min-width: 768px) {\n  .agreement-content-viewport[_ngcontent-%COMP%] {\n    height: 0;\n    flex: 1 1 0;\n  }\n}\n\n.agreement-school-locations[_ngcontent-%COMP%] {\n  max-height: 12rem;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  border: 1px solid #e4e9f2;\n  border-radius: 0.25rem;\n}\n\n.agreement-school-locations[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n\n.agreement-school-locations[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  padding: 0.5rem 0.75rem;\n  overflow-wrap: anywhere;\n}\n\n.agreement-school-locations[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]    + li[_ngcontent-%COMP%] {\n  border-top: 1px solid #e4e9f2;\n}\n\n\n\n.ngx-datatable[_ngcontent-%COMP%]   .datatable-body-cell[_ngcontent-%COMP%] {\n  white-space: normal !important;\n  word-wrap: break-word !important;\n  overflow-wrap: break-word !important;\n}\n\n\n\n.text-wrap[_ngcontent-%COMP%] {\n  white-space: normal !important;\n  word-wrap: break-word !important;\n  overflow-wrap: break-word !important;\n  max-width: 200px;\n  \n}\n\n.scroll-indicator[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 20px;\n  right: 20px;\n  z-index: 10;\n  background: var(--primary-color);\n  color: white;\n  width: 45px;\n  height: 45px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);\n  animation: bounce 2s infinite;\n  cursor: pointer;\n  pointer-events: auto;\n  transition: background 0.3s ease, transform 0.2s ease;\n}\n\n.scroll-indicator[_ngcontent-%COMP%]:hover {\n  background: var(--brand-600);\n  transform: scale(1.1);\n}\n\n.scroll-indicator[_ngcontent-%COMP%]:active {\n  transform: scale(0.95);\n}\n\n.scroll-indicator[_ngcontent-%COMP%]   nb-icon[_ngcontent-%COMP%] {\n  font-size: 22px;\n}\n\n@keyframes bounce {\n  0%, 20%, 50%, 80%, 100% {\n    transform: translateY(0);\n  }\n  40% {\n    transform: translateY(-10px);\n  }\n  60% {\n    transform: translateY(-5px);\n  }\n}\n\n\n\n@media (max-width: 599px) {\n  .scroll-indicator[_ngcontent-%COMP%] {\n    bottom: 15px;\n    right: 15px;\n    width: 40px;\n    height: 40px;\n  }\n  .scroll-indicator[_ngcontent-%COMP%]   nb-icon[_ngcontent-%COMP%] {\n    font-size: 20px;\n  }\n}\n\n\n\n.revision-history-modal[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  display: flex;\n  flex-direction: column;\n  overflow-x: hidden;\n}\n\n.revision-history-modal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n\n.revision-history-modal[_ngcontent-%COMP%]   .modal-body.revision-history-body[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow-y: auto;\n  overflow-x: hidden;\n}\n\n.revision-history-modal[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n\n\n\n.revision-accordion[_ngcontent-%COMP%]     nb-accordion-item nb-accordion-item-body {\n  overflow: hidden !important;\n}\n\n.revision-accordion[_ngcontent-%COMP%]     nb-accordion-item nb-accordion-item-body .item-body {\n  padding: 1rem;\n  overflow: hidden !important;\n}\n\n  .modal-dialog {\n  overflow-x: hidden !important;\n}\n\n  .modal-dialog .modal-content {\n  overflow-x: hidden !important;\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    8266:
    /*!**********************************************************************************************************************!*\
      !*** ./src/app/@core/components/admission-candidate-agreement-detail/admission-candidate-agreement-detail.module.ts ***!
      \**********************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AdmissionCandidateAgreementDetailModule": function AdmissionCandidateAgreementDetailModule() {
          return (
            /* binding */
            _AdmissionCandidateAgreementDetailModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _admission_candidate_agreement_detail_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./admission-candidate-agreement-detail.component */
      78805);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! @swimlane/ngx-datatable */
      85297);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _directives_directive_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../directives/directive.module */
      16013);
      /* harmony import */


      var _theme_components_select_options_academic_year_academic_year_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../@theme/components/select-options/academic-year/academic-year.module */
      34297);
      /* harmony import */


      var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.module */
      74338);
      /* harmony import */


      var _select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../select-batch/select-batch.module */
      28490);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var _AdmissionCandidateAgreementDetailModule = /*#__PURE__*/_createClass(function _AdmissionCandidateAgreementDetailModule() {
        _classCallCheck(this, _AdmissionCandidateAgreementDetailModule);
      });

      _AdmissionCandidateAgreementDetailModule.ɵfac = function AdmissionCandidateAgreementDetailModule_Factory(t) {
        return new (t || _AdmissionCandidateAgreementDetailModule)();
      };

      _AdmissionCandidateAgreementDetailModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineNgModule"]({
        type: _AdmissionCandidateAgreementDetailModule
      });
      _AdmissionCandidateAgreementDetailModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjector"]({
        imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_6__.CommonModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbCardModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbButtonModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbIconModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbInputModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbSpinnerModule, _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_8__.NgxDatatableModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_9__.TranslateModule, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.ReactiveFormsModule, _directives_directive_module__WEBPACK_IMPORTED_MODULE_1__.DirectiveModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbFormFieldModule, _theme_components_select_options_academic_year_academic_year_module__WEBPACK_IMPORTED_MODULE_2__.AcademicYearModule, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_module__WEBPACK_IMPORTED_MODULE_3__.SchoolLevelAndLocationFilteredModule, _select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_4__.SelectBatchModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbAccordionModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbBadgeModule]]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵsetNgModuleScope"](_AdmissionCandidateAgreementDetailModule, {
          declarations: [_admission_candidate_agreement_detail_component__WEBPACK_IMPORTED_MODULE_0__.AdmissionCandidateAgreementDetailComponent],
          imports: [_angular_common__WEBPACK_IMPORTED_MODULE_6__.CommonModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbCardModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbButtonModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbIconModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbInputModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbSpinnerModule, _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_8__.NgxDatatableModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_9__.TranslateModule, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.ReactiveFormsModule, _directives_directive_module__WEBPACK_IMPORTED_MODULE_1__.DirectiveModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbFormFieldModule, _theme_components_select_options_academic_year_academic_year_module__WEBPACK_IMPORTED_MODULE_2__.AcademicYearModule, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_module__WEBPACK_IMPORTED_MODULE_3__.SchoolLevelAndLocationFilteredModule, _select_batch_select_batch_module__WEBPACK_IMPORTED_MODULE_4__.SelectBatchModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbAccordionModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_7__.NbBadgeModule],
          exports: [_admission_candidate_agreement_detail_component__WEBPACK_IMPORTED_MODULE_0__.AdmissionCandidateAgreementDetailComponent]
        });
      })();
      /***/

    },

    /***/
    99615:
    /*!*************************************************************************************************************************!*\
      !*** ./src/app/@core/components/admission-candidate-agreement-upsert/admission-candidate-agreement-upsert.component.ts ***!
      \*************************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AdmissionCandidateAgreementUpsertComponent": function AdmissionCandidateAgreementUpsertComponent() {
          return (
            /* binding */
            _AdmissionCandidateAgreementUpsertComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../data/code */
      93605);
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! sweetalert2/dist/sweetalert2.js */
      13913);
      /* harmony import */


      var sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_1__);
      /* harmony import */


      var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! @ng-bootstrap/ng-bootstrap */
      72075);
      /* harmony import */


      var _api_admission_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../api/admission.service */
      78891);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _utils_ckeditor_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../utils/ckeditor.service */
      9019);
      /* harmony import */


      var _select_multiple_school_location_select_multiple_school_location_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../select-multiple-school-location/select-multiple-school-location.component */
      47911);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! @ckeditor/ckeditor5-angular */
      1544);

      var _c0 = ["modalAgreementUpsert"];

      function AdmissionCandidateAgreementUpsertComponent_ng_template_0_div_36_option_12_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "option", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var tagging_r7 = ctx.$implicit;

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("value", tagging_r7.tagging_name);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", tagging_r7.tagging_name, " ");
        }
      }

      function AdmissionCandidateAgreementUpsertComponent_ng_template_0_div_36_Template(rf, ctx) {
        if (rf & 1) {
          var _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](1, "div", 28);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](2, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](3, "label", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](5, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](6, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](7, "div", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](8, "select", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("change", function AdmissionCandidateAgreementUpsertComponent_ng_template_0_div_36_Template_select_change_8_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r9);

            var ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);

            return ctx_r8.onChangeTagging($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](9, "option", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](10);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](11, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](12, AdmissionCandidateAgreementUpsertComponent_ng_template_0_div_36_option_12_Template, 2, 2, "option", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](5, 4, "other.menu_admission.agreement.add.tagging"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵattribute"]("disabled", ctx_r4.loading.submit ? true : null);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](11, 6, "other.menu_admission.agreement.add.select"));

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngForOf", ctx_r4.tagging);
        }
      }

      function AdmissionCandidateAgreementUpsertComponent_ng_template_0_Template(rf, ctx) {
        if (rf & 1) {
          var _r11 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 1);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](1, "div", 2);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](2, "h5", 3);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](4, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](5, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](6, "button", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function AdmissionCandidateAgreementUpsertComponent_ng_template_0_Template_button_click_6_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r11);

            var ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();

            return ctx_r10.closeModal();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](7, "span", 5);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](8, "\xD7");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](9, "div", 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](10, "form", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](11, "div", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](12, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](13, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](14, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](15, "label", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](16);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](17, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](18, "span", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](19, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](20, "skr-select-multiple-school-location", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("selectedSchoolLocationIdsChange", function AdmissionCandidateAgreementUpsertComponent_ng_template_0_Template_skr_select_multiple_school_location_selectedSchoolLocationIdsChange_20_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r11);

            var ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();

            return ctx_r12.onSchoolLocationIdsChange($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](21, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](22, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](23, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](24, "label", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](25);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](26, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](27, "span", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](28, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](29, "input", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](30, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](31, "label", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](32);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](33, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](34, "span", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](35, "*");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](36, AdmissionCandidateAgreementUpsertComponent_ng_template_0_div_36_Template, 13, 8, "div", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](37, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](38, "div", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](39, "ckeditor", 18, 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("ready", function AdmissionCandidateAgreementUpsertComponent_ng_template_0_Template_ckeditor_ready_39_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r11);

            var ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();

            return ctx_r13.ckeditorService.onReady($event);
          })("input", function AdmissionCandidateAgreementUpsertComponent_ng_template_0_Template_ckeditor_input_39_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r11);

            var ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();

            return ctx_r14.onInputChange($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](41, "div", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](42, "label", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](43);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](44, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](45, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](46, "div", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](47, "nb-toggle", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("checkedChange", function AdmissionCandidateAgreementUpsertComponent_ng_template_0_Template_nb_toggle_checkedChange_47_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r11);

            var ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();

            return ctx_r15.onTogglePublished($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](48);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](49, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](50, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](51, "div", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](52, "div", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](53, "div", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](54, "button", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function AdmissionCandidateAgreementUpsertComponent_ng_template_0_Template_button_click_54_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r11);

            var ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();

            return ctx_r16.closeModal();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](55, "nb-icon", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](56);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](57, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](58, " \xA0 ");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](59, "button", 26);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function AdmissionCandidateAgreementUpsertComponent_ng_template_0_Template_button_click_59_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r11);

            var ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();

            return ctx_r17.submitAgreement();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](60, "nb-icon", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](61);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](62, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("nbSpinner", ctx_r1.loading.view);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", ctx_r1.mode === "add" ? _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](4, 27, "other.menu_admission.agreement.list.add_new") : _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](5, 29, "other.menu_admission.agreement.list.edit"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵclassProp"]("form-disabled", ctx_r1.loading.submit);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("formGroup", ctx_r1.agreementForm);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](17, 31, "other.menu_admission.agreement.add.school_location"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("isDisabled", ctx_r1.loading.submit)("lockedSchoolLocations", ctx_r1.lockedSchoolLocations)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](21, 33, "other.menu_admission.agreement.add.select_school_location"))("selectedSchoolLocationIds", ctx_r1.agreementForm.controls["school_location_ids"].value);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](26, 35, "other.menu_admission.agreement.add.title"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("disabled", ctx_r1.loading.submit);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](33, 37, "other.menu_admission.agreement.add.content"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r1.tagging.length > 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("id", "editor-" + ctx_r1.mode)("config", ctx_r1.ckeditorService.config)("editor", ctx_r1.ckeditorService.editor)("disabled", ctx_r1.loading.submit);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](44, 39, "other.menu_admission.agreement.add.status"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("disabled", ctx_r1.loading.submit)("checked", ctx_r1.isPublished);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", ctx_r1.isPublished ? _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](49, 41, "other.menu_admission.agreement.add.published") : _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](50, 43, "other.menu_admission.agreement.add.unpublished"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("disabled", ctx_r1.loading.submit);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](57, 45, "main.close"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("disabled", ctx_r1.loading.submit)("nbSpinner", ctx_r1.loading.submit);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](62, 47, "main.submit"), " ");
        }
      }

      var _AdmissionCandidateAgreementUpsertComponent = /*#__PURE__*/function () {
        function _AdmissionCandidateAgreementUpsertComponent(modal, admissionService, toastr, ref, translate, ckeditorService) {
          _classCallCheck(this, _AdmissionCandidateAgreementUpsertComponent);

          this.modal = modal;
          this.admissionService = admissionService;
          this.toastr = toastr;
          this.ref = ref;
          this.translate = translate;
          this.ckeditorService = ckeditorService;
          this.mode = 'add';
          this.agreementMasterId = null;
          this.onSuccess = new _angular_core__WEBPACK_IMPORTED_MODULE_5__.EventEmitter();
          this.onClose = new _angular_core__WEBPACK_IMPORTED_MODULE_5__.EventEmitter();
          this.onLoadingChange = new _angular_core__WEBPACK_IMPORTED_MODULE_5__.EventEmitter();
          this.loading = {
            view: false,
            submit: false
          };
          this.tagging = [];
          this.agreementCurrentContent = null;
          this.signatureCount = 0;
          this.lockedSchoolLocations = [];
          this.ngbModalOptions = {
            backdrop: 'static',
            keyboard: false,
            size: 'xl',
            centered: true
          };
        }

        return _createClass(_AdmissionCandidateAgreementUpsertComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {
            this.initForms();
          }
        }, {
          key: "isPublished",
          get: function get() {
            return this.agreementForm.controls['agreement_active_status'].value === 'PUBLISHED';
          },
          set: function set(value) {
            this.agreementForm.controls['agreement_active_status'].setValue(value ? 'PUBLISHED' : 'UNPUBLISHED');
          }
        }, {
          key: "onTogglePublished",
          value: function onTogglePublished(checked) {
            this.isPublished = checked;
            this.ref.detectChanges();
          }
        }, {
          key: "initForms",
          value: function initForms() {
            this.agreementForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormGroup({
              school_location_ids: new _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormControl([]),
              title: new _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormControl(null),
              agreement_content: new _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormControl(null),
              tagging: new _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormControl(null),
              agreement_active_status: new _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormControl('PUBLISHED')
            });
            this.tempValueForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormGroup({
              school_location_ids: new _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormControl([]),
              title: new _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormControl(null),
              agreement_content: new _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormControl(null),
              agreement_active_status: new _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormControl(null)
            });
          }
        }, {
          key: "open",
          value: function open() {
            if (this.mode === 'add') {
              this.openModalForAdd();
            } else if (this.mode === 'edit') {
              this.openModalForEdit();
            }
          }
        }, {
          key: "openModalForAdd",
          value: function openModalForAdd() {
            this.loading.submit = false;
            this.signatureCount = 0;
            this.lockedSchoolLocations = [];
            this.agreementForm.reset();
            this.agreementForm.controls['school_location_ids'].setValue([]);
            this.agreementForm.controls['agreement_active_status'].setValue('PUBLISHED');
            this.ref.detectChanges();
            this.modalRef = this.modal.open(this.modalAgreementUpsert, this.ngbModalOptions);
          }
        }, {
          key: "openModalForEdit",
          value: function openModalForEdit() {
            var _this8 = this;

            if (!this.agreementMasterId) {
              this.toastr.danger('Agreement Master ID is required', _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              return;
            }

            this.loading.view = true;
            this.onLoadingChange.emit(true);
            this.ref.detectChanges();
            this.admissionService.loadAgreementMasterDetail(this.agreementMasterId).subscribe(function (response) {
              if (response.status) {
                _this8.lockedSchoolLocations = response.data.locked_school_locations || [];

                _this8.agreementForm.controls['title'].setValue(response.data.agreement_title);

                _this8.agreementForm.controls['school_location_ids'].setValue(Array.from(new Set([].concat(_toConsumableArray(_this8.normalizeSchoolLocationIds(response.data.school_location_ids)), _toConsumableArray(_this8.lockedSchoolLocations.map(function (location) {
                  return +location.school_location_id;
                }))))));

                _this8.agreementForm.controls['agreement_content'].setValue(response.data.agreement_content);

                _this8.agreementForm.controls['agreement_active_status'].setValue(response.data.agreement_active_status || 'PUBLISHED');

                _this8.tempValueForm.controls['title'].setValue(response.data.agreement_title);

                _this8.tempValueForm.controls['school_location_ids'].setValue(_this8.normalizeSchoolLocationIds(response.data.school_location_ids));

                _this8.tempValueForm.controls['agreement_content'].setValue(response.data.agreement_content);

                _this8.tempValueForm.controls['agreement_active_status'].setValue(response.data.agreement_active_status || 'PUBLISHED'); // Store signature count for validation


                _this8.signatureCount = response.data.signature_count || 0;
                _this8.loading.view = false;

                _this8.onLoadingChange.emit(false);

                _this8.modalRef = _this8.modal.open(_this8.modalAgreementUpsert, _this8.ngbModalOptions);
              } else {
                _this8.loading.view = false;

                _this8.onLoadingChange.emit(false);

                if (response.data && response.data.pop_up) {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_1___default().fire({
                    title: 'Error!',
                    text: response.message,
                    icon: 'warning',
                    confirmButtonColor: '#3085d6',
                    confirmButtonText: 'OK',
                    allowOutsideClick: false
                  });
                } else {
                  _this8.toastr.danger(response.message, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                }
              }

              _this8.ref.detectChanges();
            }, function (err) {
              _this8.toastr.danger(_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this8.loading.view = false;

              _this8.onLoadingChange.emit(false);

              _this8.ref.detectChanges();
            });
          }
        }, {
          key: "submitAgreement",
          value: function submitAgreement() {
            if (this.normalizeSchoolLocationIds(this.agreementForm.controls['school_location_ids'].value).length === 0) {
              this.toastr.warning(this.translate.instant('other.menu_admission.agreement.add.required_school_location'), _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              return;
            }

            if (this.mode === 'add') {
              this.submitAddNewAgreement();
            } else if (this.mode === 'edit') {
              this.submitEditAgreement();
            }
          }
        }, {
          key: "submitAddNewAgreement",
          value: function submitAddNewAgreement() {
            var _this9 = this;

            if (this.loading.submit) {
              return;
            }

            this.loading.submit = true;
            this.onLoadingChange.emit(true);
            this.ref.detectChanges();
            this.admissionService.addNewAgreement(this.agreementForm.value).subscribe(function (response) {
              if (response.status) {
                _this9.modal.dismissAll();

                _this9.loading.submit = false;

                _this9.onLoadingChange.emit(false);

                sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_1___default().fire({
                  title: 'Information!',
                  text: 'Data inserted successfully',
                  icon: 'success',
                  confirmButtonColor: '#3085d6',
                  confirmButtonText: 'OK',
                  allowOutsideClick: false
                }).then(function (res2) {
                  if (res2.isConfirmed) {
                    _this9.onSuccess.emit();
                  }
                });
              } else {
                _this9.loading.submit = false;

                _this9.onLoadingChange.emit(false);

                if (response.data && response.data.pop_up) {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_1___default().fire({
                    title: 'Error!',
                    text: response.message,
                    icon: 'warning',
                    confirmButtonColor: '#3085d6',
                    confirmButtonText: 'OK',
                    allowOutsideClick: false
                  });
                } else {
                  _this9.toastr.danger(response.message, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                }
              }

              _this9.ref.detectChanges();
            }, function (err) {
              _this9.toastr.danger(_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this9.loading.submit = false;

              _this9.onLoadingChange.emit(false);

              _this9.ref.detectChanges();
            });
          }
        }, {
          key: "submitEditAgreement",
          value: function submitEditAgreement() {
            var _this10 = this;

            this.loading.submit = true;
            this.onLoadingChange.emit(true);
            this.ref.detectChanges(); // Check if no changes detected

            if (this.tempValueForm.controls['title'].value === this.agreementForm.controls['title'].value && this.sameSchoolLocations(this.tempValueForm.controls['school_location_ids'].value, this.agreementForm.controls['school_location_ids'].value) && this.tempValueForm.controls['agreement_content'].value === this.agreementForm.controls['agreement_content'].value && this.tempValueForm.controls['agreement_active_status'].value === this.agreementForm.controls['agreement_active_status'].value) {
              sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_1___default().fire({
                title: 'Information!',
                text: 'No changes detected. Skip to update data.',
                icon: 'warning',
                confirmButtonColor: '#3085d6',
                confirmButtonText: 'OK',
                allowOutsideClick: false
              });
              this.loading.submit = false;
              this.onLoadingChange.emit(false);
              this.ref.detectChanges();
              return;
            } // Check if there are signatures


            var documentChanged = this.tempValueForm.controls['title'].value !== this.agreementForm.controls['title'].value || this.tempValueForm.controls['agreement_content'].value !== this.agreementForm.controls['agreement_content'].value || this.tempValueForm.controls['agreement_active_status'].value !== this.agreementForm.controls['agreement_active_status'].value;

            if (this.signatureCount > 0 && documentChanged) {
              this.loading.submit = false;
              this.onLoadingChange.emit(false);
              this.ref.detectChanges();
              var warningText = this.translate.instant('other.menu_admission.agreement.edit.cannot_edit_warning');
              var signaturesText = this.translate.instant('other.menu_admission.agreement.edit.signatures_text');
              var questionText = this.translate.instant('other.menu_admission.agreement.edit.create_new_question');
              var yesButton = this.translate.instant('other.menu_admission.agreement.edit.yes_create_new');
              var noButton = this.translate.instant('other.menu_admission.agreement.edit.no_cancel');
              sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_1___default().fire({
                title: 'Warning!',
                html: "".concat(warningText, " <strong>").concat(this.signatureCount, "</strong> ").concat(signaturesText, "<br><br>").concat(questionText),
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: yesButton,
                cancelButtonText: noButton,
                allowOutsideClick: false,
                reverseButtons: true
              }).then(function (result) {
                if (result.isConfirmed) {
                  // User wants to create new agreement
                  _this10.submitAddNewAgreement();
                }
              });
              return;
            } // Proceed with edit if no signatures


            this.admissionService.submitEditAgreement(this.agreementMasterId, this.agreementForm.value).subscribe(function (response) {
              if (response.status) {
                _this10.modal.dismissAll();

                _this10.loading.submit = false;

                _this10.onLoadingChange.emit(false);

                sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_1___default().fire({
                  title: 'Information!',
                  text: 'Data updated successfully',
                  icon: 'success',
                  confirmButtonColor: '#3085d6',
                  confirmButtonText: 'OK',
                  allowOutsideClick: false
                }).then(function (res2) {
                  if (res2.isConfirmed) {
                    _this10.onSuccess.emit();
                  }
                });
              } else {
                _this10.loading.submit = false;

                _this10.onLoadingChange.emit(false);

                if (response.data && response.data.pop_up) {
                  sweetalert2_dist_sweetalert2_js__WEBPACK_IMPORTED_MODULE_1___default().fire({
                    title: 'Error!',
                    text: response.message,
                    icon: 'warning',
                    confirmButtonColor: '#3085d6',
                    confirmButtonText: 'OK',
                    allowOutsideClick: false
                  });
                } else {
                  _this10.toastr.danger(response.message, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                }
              }

              _this10.ref.detectChanges();
            }, function (err) {
              _this10.toastr.danger(_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

              _this10.loading.submit = false;

              _this10.onLoadingChange.emit(false);

              _this10.ref.detectChanges();
            });
          }
        }, {
          key: "closeModal",
          value: function closeModal() {
            this.modal.dismissAll();
            this.onClose.emit();
            this.ref.detectChanges();
          }
        }, {
          key: "onInputChange",
          value: function onInputChange(event) {
            var _this11 = this;

            if (event.data && event.data === '@') {
              this.admissionService.getAgreementTemplateTagging().subscribe(function (response) {
                if (response.status) {
                  _this11.tagging = response.data;
                }
              }, function (err) {
                _this11.toastr.danger(_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

                _this11.ref.detectChanges();
              });
            }

            this.agreementCurrentContent = event;
            this.ref.detectChanges();
            return event;
          }
        }, {
          key: "onChangeTagging",
          value: function onChangeTagging(event) {
            if (!event.target.value) {
              return null;
            }

            var editor = this.agreementCurrentContent.srcElement.ckeditorInstance;
            var model = editor.model;
            var selection = model.document.selection;
            var insertPosition = selection.getFirstPosition();
            model.change(function (writer) {
              if (!selection.isCollapsed) {
                writer.remove(selection.getFirstRange());
              }

              writer.insertText(event.target.value, insertPosition);
            });
            this.tagging = [];
            this.ref.detectChanges();
          }
        }, {
          key: "onSchoolLocationIdsChange",
          value: function onSchoolLocationIdsChange(schoolLocationIds) {
            this.agreementForm.controls['school_location_ids'].setValue(this.normalizeSchoolLocationIds(schoolLocationIds));
            this.agreementForm.controls['school_location_ids'].markAsDirty();
          }
        }, {
          key: "sameSchoolLocations",
          value: function sameSchoolLocations(first, second) {
            var firstIds = this.normalizeSchoolLocationIds(first).sort(function (a, b) {
              return a - b;
            });
            var secondIds = this.normalizeSchoolLocationIds(second).sort(function (a, b) {
              return a - b;
            });
            return firstIds.length === secondIds.length && firstIds.every(function (id, index) {
              return id === secondIds[index];
            });
          }
        }, {
          key: "normalizeSchoolLocationIds",
          value: function normalizeSchoolLocationIds(value) {
            var values = value;

            if (typeof values === 'string') {
              try {
                values = JSON.parse(values);
              } catch (_a) {
                values = [];
              }
            }

            if (!Array.isArray(values)) {
              return [];
            }

            return Array.from(new Set(values.map(Number).filter(function (id) {
              return Number.isInteger(id) && id > 0;
            })));
          }
        }]);
      }();

      _AdmissionCandidateAgreementUpsertComponent.ɵfac = function AdmissionCandidateAgreementUpsertComponent_Factory(t) {
        return new (t || _AdmissionCandidateAgreementUpsertComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_7__.NgbModal), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_api_admission_service__WEBPACK_IMPORTED_MODULE_2__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_5__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_9__.TranslateService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_utils_ckeditor_service__WEBPACK_IMPORTED_MODULE_3__.CkeditorService));
      };

      _AdmissionCandidateAgreementUpsertComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({
        type: _AdmissionCandidateAgreementUpsertComponent,
        selectors: [["skr-admission-candidate-agreement-upsert"]],
        viewQuery: function AdmissionCandidateAgreementUpsertComponent_Query(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵviewQuery"](_c0, 5);
          }

          if (rf & 2) {
            var _t;

            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵloadQuery"]()) && (ctx.modalAgreementUpsert = _t.first);
          }
        },
        inputs: {
          mode: "mode",
          agreementMasterId: "agreementMasterId"
        },
        outputs: {
          onSuccess: "onSuccess",
          onClose: "onClose",
          onLoadingChange: "onLoadingChange"
        },
        decls: 2,
        vars: 0,
        consts: [["modalAgreementUpsert", ""], ["nbSpinnerSize", "giant", 1, "modal-content", 3, "nbSpinner"], [1, "modal-header"], [1, "font-weight-bold"], ["aria-label", "Close", "type", "button", 1, "close", 3, "click"], ["aria-hidden", "true"], [1, "modal-body"], [1, "row", 3, "formGroup"], [1, "col-12"], [1, "row"], [1, "col-md-6"], [1, "form-group"], [1, "label"], [1, "text-danger"], [3, "isDisabled", "lockedSchoolLocations", "placeholder", "selectedSchoolLocationIds", "selectedSchoolLocationIdsChange"], ["nbInput", "", "fullWidth", "", "type", "text", "formControlName", "title", 3, "disabled"], ["class", "row", 4, "ngIf"], [1, "col-md-12"], ["formControlName", "agreement_content", 3, "id", "config", "editor", "disabled", "ready", "input"], ["editor", ""], [1, "col-md-8"], [3, "disabled", "checked", "checkedChange"], [1, "modal-footer"], [1, "row", "float-right"], ["nbButton", "", "status", "info", 3, "disabled", "click"], ["icon", "close-outline"], ["nbButton", "", "status", "primary", 3, "disabled", "nbSpinner", "click"], ["icon", "checkmark-outline"], [1, "col-md-3"], ["nbSelect", "", "fullWidth", "", "formControlName", "tagging", 1, "form-control", 3, "change"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], [3, "value"]],
        template: function AdmissionCandidateAgreementUpsertComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](0, AdmissionCandidateAgreementUpsertComponent_ng_template_0_Template, 63, 49, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplateRefExtractor"]);
          }
        },
        directives: [_nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbSpinnerDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_6__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormGroupDirective, _select_multiple_school_location_select_multiple_school_location_component__WEBPACK_IMPORTED_MODULE_4__.SelectMultipleSchoolLocationComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormControlName, _angular_common__WEBPACK_IMPORTED_MODULE_10__.NgIf, _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_11__.CKEditorComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbToggleComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbIconComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_6__["ɵNgSelectMultipleOption"], _angular_common__WEBPACK_IMPORTED_MODULE_10__.NgForOf],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_9__.TranslatePipe],
        styles: [".agreement-form[_ngcontent-%COMP%] {\n  color: var(--gray-800);\n}\n\n.form-label[_ngcontent-%COMP%] {\n  color: var(--gray-700);\n  font-size: var(--font-size-sm);\n  font-weight: var(--font-weight-semibold);\n}\n\n.form-control[_ngcontent-%COMP%] {\n  border-color: var(--border-light);\n  border-radius: var(--border-radius-sm);\n}\n\n.form-control[_ngcontent-%COMP%]:focus {\n  border-color: var(--primary-color);\n  box-shadow: 0 0 0 0.2rem rgba(26, 152, 208, 0.14);\n}\n\n.invalid-feedback[_ngcontent-%COMP%] {\n  display: block;\n}\n\n.status-toggle[_ngcontent-%COMP%] {\n  padding-top: var(--spacing-xs);\n}\n\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  grid-gap: var(--spacing-sm);\n  gap: var(--spacing-sm);\n  width: 100%;\n}\n\n@media (max-width: 576px) {\n  .form-actions[_ngcontent-%COMP%] {\n    flex-direction: column-reverse;\n  }\n}\n\n  .agreement-modal .modal-dialog {\n  max-height: 90vh;\n  display: flex;\n}\n\n  .agreement-modal .modal-content {\n  display: flex;\n  flex-direction: column;\n  max-height: 90vh;\n  overflow: hidden;\n}\n\n  .agreement-modal .modal-header {\n  flex-shrink: 0;\n}\n\n  .agreement-modal .modal-body {\n  flex: 0 1 auto;\n  max-height: calc(90vh - 130px);\n  overflow-y: auto;\n  border-bottom: none !important;\n  padding-bottom: var(--spacing-md);\n  margin-bottom: 0;\n}\n\n  .agreement-modal .modal-footer {\n  flex-shrink: 0;\n  border-top: 1px solid var(--border-light) !important;\n  margin-top: 0 !important;\n  padding-top: var(--spacing-sm) !important;\n}\n\n  .agreement-modal .form-actions {\n  padding-top: 0 !important;\n  margin-top: 0 !important;\n  border-top: none !important;\n}\n\n.form-disabled[_ngcontent-%COMP%] {\n  pointer-events: none;\n  opacity: 0.75;\n}"]
      });
      /***/
    },

    /***/
    30934:
    /*!**********************************************************************************************************************!*\
      !*** ./src/app/@core/components/admission-candidate-agreement-upsert/admission-candidate-agreement-upsert.module.ts ***!
      \**********************************************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AdmissionCandidateAgreementUpsertModule": function AdmissionCandidateAgreementUpsertModule() {
          return (
            /* binding */
            _AdmissionCandidateAgreementUpsertModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! @ckeditor/ckeditor5-angular */
      1544);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _admission_candidate_agreement_upsert_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./admission-candidate-agreement-upsert.component */
      99615);
      /* harmony import */


      var _select_multiple_school_location_select_multiple_school_location_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../select-multiple-school-location/select-multiple-school-location.module */
      96274);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var _AdmissionCandidateAgreementUpsertModule = /*#__PURE__*/_createClass(function _AdmissionCandidateAgreementUpsertModule() {
        _classCallCheck(this, _AdmissionCandidateAgreementUpsertModule);
      });

      _AdmissionCandidateAgreementUpsertModule.ɵfac = function AdmissionCandidateAgreementUpsertModule_Factory(t) {
        return new (t || _AdmissionCandidateAgreementUpsertModule)();
      };

      _AdmissionCandidateAgreementUpsertModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineNgModule"]({
        type: _AdmissionCandidateAgreementUpsertModule
      });
      _AdmissionCandidateAgreementUpsertModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
        imports: [[_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.ReactiveFormsModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbButtonModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbIconModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbSpinnerModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbInputModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbSelectModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbToggleModule, _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_6__.CKEditorModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_7__.TranslateModule, _select_multiple_school_location_select_multiple_school_location_module__WEBPACK_IMPORTED_MODULE_1__.SelectMultipleSchoolLocationModule]]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsetNgModuleScope"](_AdmissionCandidateAgreementUpsertModule, {
          declarations: [_admission_candidate_agreement_upsert_component__WEBPACK_IMPORTED_MODULE_0__.AdmissionCandidateAgreementUpsertComponent],
          imports: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.ReactiveFormsModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbButtonModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbIconModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbSpinnerModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbInputModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbSelectModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbToggleModule, _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_6__.CKEditorModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_7__.TranslateModule, _select_multiple_school_location_select_multiple_school_location_module__WEBPACK_IMPORTED_MODULE_1__.SelectMultipleSchoolLocationModule],
          exports: [_admission_candidate_agreement_upsert_component__WEBPACK_IMPORTED_MODULE_0__.AdmissionCandidateAgreementUpsertComponent]
        });
      })();
      /***/

    },

    /***/
    24:
    /*!**************************************************************************************!*\
      !*** ./src/app/pages/admission/agreement/agreement-list/agreement-list.component.ts ***!
      \**************************************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AgreementListComponent": function AgreementListComponent() {
          return (
            /* binding */
            _AgreementListComponent
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_forms__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(
      /*! @angular/forms */
      93324);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(
      /*! rxjs/operators */
      37299);
      /* harmony import */


      var rxjs_operators__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(
      /*! rxjs/operators */
      88561);
      /* harmony import */


      var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ../../../../@core/data/code */
      93605);
      /* harmony import */


      var _core_data_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../../../../@core/data/page */
      63784);
      /* harmony import */


      var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(
      /*! @swimlane/ngx-datatable */
      85297);
      /* harmony import */


      var _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../../@core/data/permissions */
      19414);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! sweetalert2 */
      3420);
      /* harmony import */


      var sweetalert2__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_3__);
      /* harmony import */


      var _core_utils_scroll_layout__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../../@core/utils/scroll-layout */
      68049);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(
      /*! @angular/core */
      42741);
      /* harmony import */


      var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ../../../../@core/api/auth.service */
      20586);
      /* harmony import */


      var _core_api_admission_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ../../../../@core/api/admission.service */
      78891);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(
      /*! @ngx-translate/core */
      81633);
      /* harmony import */


      var _angular_common__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(
      /*! @angular/common */
      16274);
      /* harmony import */


      var _core_components_admission_candidate_agreement_upsert_admission_candidate_agreement_upsert_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! ../../../../@core/components/admission-candidate-agreement-upsert/admission-candidate-agreement-upsert.component */
      99615);
      /* harmony import */


      var _core_components_admission_candidate_agreement_detail_admission_candidate_agreement_detail_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! ../../../../@core/components/admission-candidate-agreement-detail/admission-candidate-agreement-detail.component */
      78805);
      /* harmony import */


      var _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! ../../../../@theme/components/select-options/school-level-and-location-filtered/school-level-and-location-filtered.component */
      23414);
      /* harmony import */


      var _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(
      /*! ../../../../@theme/components/status-loading/status-loading.component */
      43107);
      /* harmony import */


      var _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(
      /*! ../../../../@theme/components/pagination/pagination.component */
      91301);
      /* harmony import */


      var _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(
      /*! ../../../../@theme/directives/sortable-column.directive */
      16410);

      var _c0 = ["dataTable"];
      var _c1 = ["agreementUpsertComponent"];

      function AgreementListComponent_nb_card_0_button_8_Template(rf, ctx) {
        if (rf & 1) {
          var _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 23);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AgreementListComponent_nb_card_0_button_8_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r8);

            var ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);

            return ctx_r7.onClickAddAgreement();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](1, "i", 24);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](3, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](3, 1, "other.menu_admission.batch.list.add_data"), " ");
        }
      }

      function AgreementListComponent_nb_card_0_ng_container_19_div_1_th_4_Template(rf, ctx) {
        if (rf & 1) {
          var _r16 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "th", 33);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("sort", function AgreementListComponent_nb_card_0_ng_container_19_div_1_th_4_Template_th_sort_0_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r16);

            var ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);

            return ctx_r15.onSort($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var col_r14 = ctx.$implicit;

          var ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("is-sortable", col_r14.sortable)("skr-list-table__action-col", col_r14.prop === "actions");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("skrSortableColumn", col_r14)("pageParam", ctx_r12.pageParam);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](2, 7, col_r14.header), " ");
        }
      }

      function AgreementListComponent_nb_card_0_ng_container_19_div_1_tr_6_i_3_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](0, "i", 45);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](1, "translate");
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("title", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](1, 1, "other.menu_admission.agreement.list.school_location_not_set_up"));
        }
      }

      function AgreementListComponent_nb_card_0_ng_container_19_div_1_tr_6_button_26_Template(rf, ctx) {
        if (rf & 1) {
          var _r23 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 46);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AgreementListComponent_nb_card_0_ng_container_19_div_1_tr_6_button_26_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r23);

            var row_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;

            var ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);

            return ctx_r21.openModalEditAgreement(row_r17.agreement_master_id);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](1, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "i", 47);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("title", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](1, 1, "other.menu_admission.agreement.list.edit"));
        }
      }

      function AgreementListComponent_nb_card_0_ng_container_19_div_1_tr_6_button_27_Template(rf, ctx) {
        if (rf & 1) {
          var _r26 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 48);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AgreementListComponent_nb_card_0_ng_container_19_div_1_tr_6_button_27_Template_button_click_0_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r26);

            var row_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;

            var ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);

            return ctx_r24.onClickDelete(row_r17.agreement_master_id);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](1, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "i", 49);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("title", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](1, 1, "other.menu_admission.batch.list.delete"));
        }
      }

      function AgreementListComponent_nb_card_0_ng_container_19_div_1_tr_6_Template(rf, ctx) {
        if (rf & 1) {
          var _r28 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "div", 34);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](3, AgreementListComponent_nb_card_0_ng_container_19_div_1_tr_6_i_3_Template, 2, 3, "i", 35);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "span", 36);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](7, "span", 37);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](10, "span", 38);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](12, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](13);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](14, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](15);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](16, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](17);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](18, "date");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](19, "td");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](20);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](21, "td", 39);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](22, "div", 40);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](23, "button", 41);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AgreementListComponent_nb_card_0_ng_container_19_div_1_tr_6_Template_button_click_23_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r28);

            var row_r17 = restoredCtx.$implicit;

            var ctx_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);

            return ctx_r27.onClickDetail(row_r17.agreement_master_id);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](24, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](25, "i", 42);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](26, AgreementListComponent_nb_card_0_ng_container_19_div_1_tr_6_button_26_Template, 3, 3, "button", 43);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](27, AgreementListComponent_nb_card_0_ng_container_19_div_1_tr_6_button_27_Template, 3, 3, "button", 44);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r17 = ctx.$implicit;

          var ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);

          var tmp_6_0;

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", !ctx_r13.hasSchoolLocations(row_r17));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](row_r17.agreement_title || "-");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](ctx_r13.getSchoolLocationNames(row_r17));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngClass", ctx_r13.getStatusClass(row_r17.agreement_active_status));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", row_r17.agreement_active_status || "-", " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](+row_r17.revision === 0 ? "ORIGINAL" : row_r17.revision);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"]((tmp_6_0 = row_r17.signature_count) !== null && tmp_6_0 !== undefined ? tmp_6_0 : "-");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](row_r17.created_at ? _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind2"](18, 12, row_r17.created_at, "dd MMM yyyy") : "-");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](row_r17.created_by_name || "-");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("title", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](24, 15, "other.menu_admission.agreement.list.detail"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r13.auth.userPermission[ctx_r13.permissions.edit]);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r13.auth.userPermission[ctx_r13.permissions["delete"]]);
        }
      }

      function AgreementListComponent_nb_card_0_ng_container_19_div_1_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 29);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "table", 30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "thead");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "tr");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](4, AgreementListComponent_nb_card_0_ng_container_19_div_1_th_4_Template, 3, 9, "th", 31);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "tbody");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](6, AgreementListComponent_nb_card_0_ng_container_19_div_1_tr_6_Template, 28, 17, "tr", 32);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngForOf", ctx_r9.columns);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngForOf", ctx_r9.displayRows);
        }
      }

      function AgreementListComponent_nb_card_0_ng_container_19_ng_template_2_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 50);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](2, 1, "main.data_not_found"));
        }
      }

      function AgreementListComponent_nb_card_0_ng_container_19_Template(rf, ctx) {
        if (rf & 1) {
          var _r30 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerStart"](0);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](1, AgreementListComponent_nb_card_0_ng_container_19_div_1_Template, 7, 2, "div", 25);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](2, AgreementListComponent_nb_card_0_ng_container_19_ng_template_2_Template, 3, 3, "ng-template", null, 26, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplateRefExtractor"]);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "div", 27);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "skr-pagination", 28);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("pageChange", function AgreementListComponent_nb_card_0_ng_container_19_Template_skr_pagination_pageChange_5_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r30);

            var ctx_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);

            return ctx_r29.setPage($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerEnd"]();
        }

        if (rf & 2) {
          var _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵreference"](3);

          var ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r4.displayRows.length)("ngIfElse", _r10);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("currentPage", ctx_r4.currentPage)("totalElements", ctx_r4.pageParam.total_elements)("pageSize", 50);
        }
      }

      function AgreementListComponent_nb_card_0_div_22_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 50);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](2, 1, "main.data_not_found"), " ");
        }
      }

      function AgreementListComponent_nb_card_0_div_23_div_1_nb_icon_4_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](0, "nb-icon", 60);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](1, "translate");
        }

        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("nbTooltip", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](1, 1, "other.menu_admission.agreement.list.school_location_not_set_up"));
        }
      }

      function AgreementListComponent_nb_card_0_div_23_div_1_div_9_button_38_Template(rf, ctx) {
        if (rf & 1) {
          var _r39 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 73);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AgreementListComponent_nb_card_0_div_23_div_1_div_9_button_38_Template_button_click_0_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r39);

            var row_r32 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;

            var ctx_r37 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);

            ctx_r37.openModalEditAgreement(row_r32.agreement_master_id);
            return $event.stopPropagation();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r32 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;

          var ctx_r35 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("nbSpinner", !!ctx_r35.loading.edit[row_r32.agreement_master_id]);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](2, 2, "other.menu_admission.agreement.list.edit"), " ");
        }
      }

      function AgreementListComponent_nb_card_0_div_23_div_1_div_9_button_39_Template(rf, ctx) {
        if (rf & 1) {
          var _r43 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 74);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AgreementListComponent_nb_card_0_div_23_div_1_div_9_button_39_Template_button_click_0_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r43);

            var row_r32 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;

            var ctx_r41 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);

            ctx_r41.onClickDelete(row_r32.agreement_master_id);
            return $event.stopPropagation();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](2, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r32 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;

          var ctx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("nbSpinner", !!ctx_r36.loading["delete"][row_r32.agreement_master_id]);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](2, 2, "other.menu_admission.batch.list.delete"), " ");
        }
      }

      function AgreementListComponent_nb_card_0_div_23_div_1_div_9_Template(rf, ctx) {
        if (rf & 1) {
          var _r47 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 61);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "div", 62);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "div", 63);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "span", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](6, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](7, "span", 65);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](10, "span", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](11);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](12, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](13, "span", 65);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](14);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](15, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](16, "span", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](17);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](18, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](19, "span", 65);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](20);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](21, "div", 66);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](22, "span", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](23);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](24, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](25, "span", 67);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](26);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](27, "date");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](28, "div", 68);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](29, "span", 64);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](30);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](31, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](32, "span", 67);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](33);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](34, "div", 69);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](35, "button", 70);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AgreementListComponent_nb_card_0_div_23_div_1_div_9_Template_button_click_35_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r47);

            var row_r32 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;

            var ctx_r45 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);

            ctx_r45.onClickDetail(row_r32.agreement_master_id);
            return $event.stopPropagation();
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](36);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](37, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](38, AgreementListComponent_nb_card_0_div_23_div_1_div_9_button_38_Template, 3, 4, "button", 71);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](39, AgreementListComponent_nb_card_0_div_23_div_1_div_9_button_39_Template, 3, 4, "button", 72);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r32 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;

          var ctx_r34 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](5);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](6, 14, "other.menu_admission.agreement.list.school_locations"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](ctx_r34.getSchoolLocationNames(row_r32));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](12, 16, "other.menu_admission.agreement.list.revision"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](+row_r32.revision === 0 ? "ORIGINAL" : row_r32.revision);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](18, 18, "other.menu_admission.agreement.list.signature_count"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](row_r32.signature_count);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](24, 20, "other.menu_admission.agreement.list.created_at"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind2"](27, 22, row_r32.created_at, "dd LLLL yyyy H:m:s"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](31, 25, "other.menu_admission.agreement.list.created_by"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](row_r32.created_by_name);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("nbSpinner", !!ctx_r34.loading.detail[row_r32.agreement_master_id]);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](37, 27, "other.menu_admission.agreement.list.detail"), " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r34.auth.userPermission[ctx_r34.permissions.edit]);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r34.auth.userPermission[ctx_r34.permissions["delete"]]);
        }
      }

      function AgreementListComponent_nb_card_0_div_23_div_1_Template(rf, ctx) {
        if (rf & 1) {
          var _r50 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 52);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "div", 53);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AgreementListComponent_nb_card_0_div_23_div_1_Template_div_click_1_listener() {
            var restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r50);

            var row_r32 = restoredCtx.$implicit;

            var ctx_r49 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);

            return ctx_r49.expandedRowId = ctx_r49.expandedRowId === row_r32.agreement_master_id ? null : row_r32.agreement_master_id;
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "div", 54);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](3, "nb-icon", 55);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](4, AgreementListComponent_nb_card_0_div_23_div_1_nb_icon_4_Template, 2, 3, "nb-icon", 56);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "h6", 57);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](7, "span", 58);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](9, AgreementListComponent_nb_card_0_div_23_div_1_div_9_Template, 40, 29, "div", 59);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var row_r32 = ctx.$implicit;

          var ctx_r31 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("is-expanded", ctx_r31.expandedRowId === row_r32.agreement_master_id);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("icon", ctx_r31.expandedRowId === row_r32.agreement_master_id ? "chevron-down-outline" : "chevron-right-outline");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", !ctx_r31.hasSchoolLocations(row_r32));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](row_r32.agreement_title);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("data-status", row_r32.agreement_active_status);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", row_r32.agreement_active_status, " ");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r31.expandedRowId === row_r32.agreement_master_id);
        }
      }

      function AgreementListComponent_nb_card_0_div_23_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](1, AgreementListComponent_nb_card_0_div_23_div_1_Template, 10, 8, "div", 51);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngForOf", ctx_r6.displayRows);
        }
      }

      function AgreementListComponent_nb_card_0_Template(rf, ctx) {
        if (rf & 1) {
          var _r52 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "nb-card", 4);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "nb-card-body");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "div", 5, 6);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "div", 7);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "div", 8);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "div", 9);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](7, "div", 10);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](8, AgreementListComponent_nb_card_0_button_8_Template, 4, 3, "button", 11);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "div", 12);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](10, "i", 13);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](11, "input", 14);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](12, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](13, "translate");

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](14, "div", 15);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](15, "div", 16);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](16, "div", 17);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](17, "skr-select-school-level-and-location-filtered", 18);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("schoolLevelAndLocationChanged", function AgreementListComponent_nb_card_0_Template_skr_select_school_level_and_location_filtered_schoolLevelAndLocationChanged_17_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r52);

            var ctx_r51 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();

            return ctx_r51.onChangeSchoolLevelAndLocation($event);
          });

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](18, "skr-status-loading", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](19, AgreementListComponent_nb_card_0_ng_container_19_Template, 6, 5, "ng-container", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](20, "div", 21);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](21, "skr-status-loading", 19);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](22, AgreementListComponent_nb_card_0_div_22_Template, 3, 3, "div", 22);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](23, AgreementListComponent_nb_card_0_div_23_Template, 2, 1, "div", 20);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        }

        if (rf & 2) {
          var ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](8);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r0.auth.userPermission[ctx_r0.permissions.add]);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpropertyInterpolate"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](12, 10, "other.menu_admission.batch.list.search"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("formControl", ctx_r0.search);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](13, 12, "other.menu_admission.batch.list.search"));

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](6);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("usingLocalStorage", false);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("show", ctx_r0.loading.page > 0 || ctx_r0.datatableHide);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", !ctx_r0.datatableHide);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("show", ctx_r0.loading.page > 0 || ctx_r0.datatableHide);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", !ctx_r0.datatableHide && ctx_r0.displayRows.length === 0);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);

          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", !ctx_r0.datatableHide && ctx_r0.displayRows.length > 0);
        }
      }

      var _AgreementListComponent = /*#__PURE__*/function () {
        function _AgreementListComponent(auth, admissionService, toastr, ref, translate) {
          _classCallCheck(this, _AgreementListComponent);

          this.auth = auth;
          this.admissionService = admissionService;
          this.toastr = toastr;
          this.ref = ref;
          this.translate = translate;
          this.pageParam = new _core_data_page__WEBPACK_IMPORTED_MODULE_1__.PageParam({
            sorts: [{
              prop: 'agreement_title',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__.SortDirection.asc
            }, {
              prop: 'agreement_active_status',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__.SortDirection.asc
            }, {
              prop: 'created_at',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__.SortDirection.asc
            }, {
              prop: 'created_by',
              dir: _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__.SortDirection.asc
            }]
          });
          this.loading = {
            "delete": {},
            page: 0,
            buttonStatus: {},
            buttonEdit: {},
            edit: {},
            detail: {}
          };
          this.subscription = {
            list: null,
            "delete": null,
            check: null,
            search: null
          };
          this.permissions = {
            add: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_AGREEMENT_ADD,
            edit: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_AGREEMENT_EDIT,
            "delete": _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_AGREEMENT_REMOVE,
            view: _core_data_permissions__WEBPACK_IMPORTED_MODULE_2__.PERMISSION_ADMISSION_AGREEMENT_VIEW
          };
          this.error = null;
          this.rows = [];
          this.currentPage = 1;
          this.columns = [{
            prop: 'agreement_title',
            header: 'other.menu_admission.agreement.list.title',
            sortable: true
          }, {
            prop: 'school_location_names',
            header: 'other.menu_admission.agreement.list.school_locations',
            sortable: false
          }, {
            prop: 'agreement_active_status',
            header: 'other.menu_admission.agreement.list.status',
            sortable: true
          }, {
            prop: 'revision',
            header: 'other.menu_admission.agreement.list.revision',
            sortable: true
          }, {
            prop: 'signature_count',
            header: 'other.menu_admission.agreement.list.signature_count',
            sortable: true
          }, {
            prop: 'created_at',
            header: 'other.menu_admission.agreement.list.created_at',
            sortable: true
          }, {
            prop: 'created_by_name',
            header: 'other.menu_admission.agreement.list.created_by',
            sortable: true
          }, {
            prop: 'actions',
            header: 'other.menu_admission.agreement.list.action',
            sortable: false
          }];
          this.search = new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null);
          this.agreementMasterId = null;
          this.openAgreementSignatureModal = false;
          this.datatableHide = false;
          this.expandedRowId = null; // Presentation-only: maps an agreement status to its pill modifier class.
          // Keeps the template free of if/else branching (styling concern, not business logic).

          this.statusClassMap = {
            ACTIVE: 'skr-list-status-pill--active',
            Active: 'skr-list-status-pill--active',
            INACTIVE: 'skr-list-status-pill--inactive',
            Inactive: 'skr-list-status-pill--inactive',
            PENDING: 'skr-list-status-pill--pending',
            Pending: 'skr-list-status-pill--pending',
            VERIFIED: 'skr-list-status-pill--verified',
            Verified: 'skr-list-status-pill--verified'
          };
        }

        return _createClass(_AgreementListComponent, [{
          key: "displayRows",
          get: function get() {
            return (this.rows || []).filter(function (row) {
              return !!row;
            });
          }
        }, {
          key: "getStatusClass",
          value: function getStatusClass(status) {
            return this.statusClassMap[status] || 'skr-list-status-pill--neutral';
          }
        }, {
          key: "ngOnInit",
          value: function ngOnInit() {
            this.initParamForm();
            this.initAgreementForm();
            this.searchAgreementList(); // Trigger the initial load so the list shows data immediately on first render.
            // Previously only search/filter changes called setPage(), so the table stayed empty
            // until the user interacted with a filter.

            this.setPage(null, true);
          }
        }, {
          key: "initParamForm",
          value: function initParamForm() {
            this.paramForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormGroup({
              academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              school_level_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              school_level_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              school_location_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              batch_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              batch_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null)
            });
          }
        }, {
          key: "initAgreementForm",
          value: function initAgreementForm() {
            this.agreementForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormGroup({
              batch_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              academic_year: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              school_location_id: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              school_location_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              agreement_title: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              agreement_status: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null),
              agreement_content: new _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControl(null)
            });
          }
        }, {
          key: "onChangeAcademicYear",
          value: function onChangeAcademicYear(item) {
            this.paramForm.controls['academic_year'].setValue(item ? item.academic_year_val : null);
            this.paramForm.controls['school_location_id'].setValue(null);
            this.paramForm.controls['school_location_name'].setValue(null);
            this.paramForm.controls['school_level_id'].setValue(null);
            this.paramForm.controls['school_level_name'].setValue(null);
            this.paramForm.controls['batch_id'].setValue(null);
            this.paramForm.controls['batch_name'].setValue(null);
            this.setPage(null, true);
            this.ref.detectChanges();
          }
        }, {
          key: "onChangeSchoolLevelAndLocation",
          value: function onChangeSchoolLevelAndLocation(item) {
            this.paramForm.controls['school_location_id'].markAsTouched();
            this.paramForm.controls['school_location_id'].setValue(item ? item.school_location_id : null);
            this.paramForm.controls['school_location_name'].setValue(item ? item.school_location_name : null);
            this.paramForm.controls['school_level_id'].markAsTouched();
            this.paramForm.controls['school_level_id'].setValue(item ? item.school_level_id : null);
            this.paramForm.controls['school_level_name'].setValue(item ? item.school_level_name : null);
            this.paramForm.controls['batch_id'].setValue(null);
            this.paramForm.controls['batch_name'].setValue(null);
            this.setPage(null, true);
          }
        }, {
          key: "onChangeBatch",
          value: function onChangeBatch(item) {
            this.paramForm.controls['batch_id'].setValue(item ? item.batch_id : null);
            this.paramForm.controls['batch_name'].setValue(item ? item.batch_name : null);
            this.setPage(null, true);
          }
        }, {
          key: "searchAgreementList",
          value: function searchAgreementList() {
            var _this12 = this;

            if (this.subscription.search) {
              this.subscription.search.unsubscribe();
            }

            this.subscription.search = this.search.valueChanges.pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_16__.debounceTime)(1000)).subscribe(function () {
              _this12.onSearch();
            });
          }
        }, {
          key: "onSearch",
          value: function onSearch() {
            if (this.search.value === this.lastSearchTerm) {
              return;
            }

            this.lastSearchTerm = this.search.value;
            this.setPage(1, true);
          }
        }, {
          key: "getAgreements",
          value: function getAgreements() {
            var _this13 = this;

            try {
              return this.admissionService.agreementList(Object.assign(Object.assign({}, _core_data_page__WEBPACK_IMPORTED_MODULE_1__.PageParam.encode(this.pageParam)), {
                search: this.search.value,
                school_location_id: this.paramForm.value.school_location_id || null
              })).pipe((0, rxjs_operators__WEBPACK_IMPORTED_MODULE_17__.map)(function (i) {
                if (i.status) {
                  return {
                    data: (i.data || []).map(function (row) {
                      return _this13.normalizeAgreementSchoolLocations(row);
                    }),
                    page: {
                      offset: i.meta.page.offset,
                      size: i.meta.page.size,
                      page_number: i.meta.page.page_number,
                      total_elements: i.meta.page.total_elements
                    }
                  };
                } else {
                  _this13.error = i.message;

                  _this13.toastr.danger(i.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                }
              }));
            } catch (err) {
              this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            }
          }
        }, {
          key: "setPage",
          value: function setPage() {
            var _this14 = this;

            var pageNumber = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1;
            var reset = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            pageNumber = reset ? 1 : pageNumber || this.currentPage || 1;

            if (reset) {
              this.datatableHide = true;
              this.pageParam.resetPage(50);
              this.rows = [];
              this.currentPage = 1;
            }

            this.currentPage = pageNumber;
            this.pageParam.page_number = pageNumber - 1;
            this.pageParam.size = 50;
            this.pageParam.offset = (pageNumber - 1) * 15;

            if (this.subscription.list) {
              this.subscription.list.unsubscribe();
              this.subscription.list = null;
            }

            this.loading.page = 1;
            this.ref.detectChanges();
            this.subscription.list = this.getAgreements().subscribe(function (pagedData) {
              _this14.loading.page = 0;
              _this14.datatableHide = false;

              if (!pagedData) {
                _this14.ref.detectChanges();

                return;
              }

              _this14.pageParam.total_elements = pagedData.page.total_elements;
              _this14.rows = pagedData.data || [];

              _this14.ref.detectChanges();

              _this14.scrollTableToTop();
            }, function () {
              _this14.loading.page = 0;
              _this14.datatableHide = false;

              _this14.ref.detectChanges();
            });
          }
        }, {
          key: "onSort",
          value: function onSort(event) {
            if (!event) {
              return;
            }

            this.pageParam.sorts = [{
              prop: event.prop,
              dir: event.dir === _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__.SortDirection.desc ? _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__.SortDirection.desc : _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_14__.SortDirection.asc
            }]; // get data & reset page

            this.setPage(1, true);
          }
        }, {
          key: "scrollTableToTop",
          value: function scrollTableToTop() {
            (0, _core_utils_scroll_layout__WEBPACK_IMPORTED_MODULE_4__.scrollLayoutToTop)();
          }
        }, {
          key: "onClickDetail",
          value: function onClickDetail(agreementMasterId) {
            this.loading.detail[agreementMasterId] = true;
            this.agreementMasterId = agreementMasterId;
            this.openAgreementSignatureModal = true;
            this.ref.detectChanges();
          }
        }, {
          key: "onAgreementSignatureLoadingComplete",
          value: function onAgreementSignatureLoadingComplete(completed) {
            if (completed && this.agreementMasterId) {
              this.loading.detail[this.agreementMasterId] = false;
              this.ref.detectChanges();
            }
          }
        }, {
          key: "onCloseAgreementSignatureModal",
          value: function onCloseAgreementSignatureModal() {
            this.openAgreementSignatureModal = false;
            this.agreementMasterId = null;
            this.ref.detectChanges();
          }
        }, {
          key: "onClickDelete",
          value: function onClickDelete(id) {
            var _this15 = this;

            try {
              this.loading["delete"][id] = true;
              this.ref.detectChanges(); // First, check signature count

              this.admissionService.loadAgreementMasterDetail(id).subscribe(function (response) {
                if (response.status) {
                  var signatureCount = response.data.signature_count || 0; // If there are signatures, show warning and prevent deletion

                  if (signatureCount > 0) {
                    _this15.loading["delete"][id] = false;

                    _this15.ref.detectChanges();

                    var warningText = _this15.translate.instant('other.menu_admission.agreement.edit.cannot_edit_warning');

                    var signaturesText = _this15.translate.instant('other.menu_admission.agreement.edit.signatures_text');

                    sweetalert2__WEBPACK_IMPORTED_MODULE_3___default().fire({
                      title: 'Warning!',
                      html: "".concat(warningText, " <strong>").concat(signatureCount, "</strong> ").concat(signaturesText),
                      icon: 'warning',
                      confirmButtonColor: '#3085d6',
                      confirmButtonText: 'OK',
                      allowOutsideClick: false
                    });
                    return;
                  } // If no signatures, proceed with delete confirmation


                  sweetalert2__WEBPACK_IMPORTED_MODULE_3___default().fire({
                    title: 'Confirmation',
                    text: 'Are you sure want to delete this data ?',
                    icon: 'warning',
                    showCancelButton: true,
                    showCloseButton: false,
                    cancelButtonColor: '#cc8800',
                    confirmButtonColor: '#3085d6',
                    cancelButtonText: 'Cancel',
                    confirmButtonText: 'OK',
                    allowOutsideClick: false,
                    reverseButtons: true
                  }).then(function (res) {
                    if (res.isConfirmed) {
                      _this15.admissionService.deleteAgreementById(id).subscribe(function (deleteResponse) {
                        if (deleteResponse.status) {
                          sweetalert2__WEBPACK_IMPORTED_MODULE_3___default().fire({
                            title: 'Information!',
                            text: 'Data deleted successfully',
                            icon: 'success',
                            confirmButtonColor: '#3085d6',
                            confirmButtonText: 'OK',
                            allowOutsideClick: false
                          }).then(function (res2) {
                            if (res2.isConfirmed) {
                              _this15.loading["delete"][id] = false;

                              _this15.setPage(null, true);
                            }
                          });
                        } else {
                          _this15.loading["delete"][id] = false;

                          _this15.toastr.danger(deleteResponse.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
                        }

                        _this15.ref.detectChanges();
                      }, function (err) {
                        _this15.loading["delete"][id] = false;

                        _this15.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

                        _this15.ref.detectChanges();
                      });
                    } else {
                      _this15.loading["delete"][id] = false;

                      _this15.ref.detectChanges();
                    }
                  });
                } else {
                  _this15.loading["delete"][id] = false;

                  _this15.toastr.danger(response.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

                  _this15.ref.detectChanges();
                }
              }, function (err) {
                _this15.loading["delete"][id] = false;

                _this15.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);

                _this15.ref.detectChanges();
              });
            } catch (err) {
              console.error(err);
              this.loading["delete"][id] = false;
              this.toastr.danger(_core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.internal_server_error, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
              this.ref.detectChanges();
            }
          }
        }, {
          key: "onClickAddAgreement",
          value: function onClickAddAgreement() {
            if (this.agreementUpsertComponent) {
              this.agreementUpsertComponent.mode = 'add';
              this.agreementUpsertComponent.open();
            }
          }
        }, {
          key: "openModalEditAgreement",
          value: function openModalEditAgreement(id) {
            this.agreementMasterId = id;

            if (this.agreementUpsertComponent) {
              this.agreementUpsertComponent.mode = 'edit';
              this.agreementUpsertComponent.agreementMasterId = id;
              this.agreementUpsertComponent.open();
            }
          }
        }, {
          key: "onAgreementUpsertSuccess",
          value: function onAgreementUpsertSuccess() {
            if (this.agreementMasterId) {
              this.loading.edit[this.agreementMasterId] = false;
            }

            this.agreementMasterId = null;
            this.setPage(null, true);
            this.ref.detectChanges();
          }
        }, {
          key: "onAgreementUpsertClose",
          value: function onAgreementUpsertClose() {
            if (this.agreementMasterId) {
              this.loading.edit[this.agreementMasterId] = false;
            }

            this.agreementMasterId = null;
            this.ref.detectChanges();
          }
        }, {
          key: "onAgreementUpsertLoadingChange",
          value: function onAgreementUpsertLoadingChange(isLoading) {
            if (this.agreementMasterId) {
              this.loading.edit[this.agreementMasterId] = isLoading;
              this.ref.detectChanges();
            }
          }
        }, {
          key: "confirmed",
          value: function confirmed(item) {
            this.setPage(null, true);
            this.ref.detectChanges();
          }
        }, {
          key: "getSchoolLocationNames",
          value: function getSchoolLocationNames(row) {
            var names = row && row.school_location_names;

            if (typeof names === 'string' && names.trim()) {
              return names;
            }

            var locations = row && Array.isArray(row.school_locations) ? row.school_locations : [];
            var values = locations.map(function (location) {
              return location && (location.school_location_name || location.school_short_name || location.school_name);
            }).filter(Boolean);
            return values.length ? values.join(', ') : '-';
          }
        }, {
          key: "hasSchoolLocations",
          value: function hasSchoolLocations(row) {
            return this.normalizeSchoolLocationIds(row && row.school_location_ids).length > 0;
          }
        }, {
          key: "normalizeAgreementSchoolLocations",
          value: function normalizeAgreementSchoolLocations(row) {
            var schoolLocations = Array.isArray(row.school_locations) ? row.school_locations : [];
            var fallbackIds = schoolLocations.map(function (location) {
              return +(location && location.school_location_id);
            }).filter(function (id) {
              return id > 0;
            });
            return Object.assign(Object.assign({}, row), {
              school_location_ids: this.normalizeSchoolLocationIds(row.school_location_ids || fallbackIds),
              school_locations: schoolLocations
            });
          }
        }, {
          key: "normalizeSchoolLocationIds",
          value: function normalizeSchoolLocationIds(value) {
            var values = value;

            if (typeof values === 'string') {
              try {
                values = JSON.parse(values);
              } catch (_a) {
                values = [];
              }
            }

            if (!Array.isArray(values)) {
              return [];
            }

            return Array.from(new Set(values.map(Number).filter(function (id) {
              return Number.isInteger(id) && id > 0;
            })));
          }
        }]);
      }();

      _AgreementListComponent.ɵfac = function AgreementListComponent_Factory(t) {
        return new (t || _AgreementListComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_5__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_core_api_admission_service__WEBPACK_IMPORTED_MODULE_6__.AdmissionService), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_18__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_13__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_19__.TranslateService));
      };

      _AgreementListComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdefineComponent"]({
        type: _AgreementListComponent,
        selectors: [["skr-agreement-list"]],
        viewQuery: function AgreementListComponent_Query(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵviewQuery"](_c0, 5);

            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵviewQuery"](_c1, 5);
          }

          if (rf & 2) {
            var _t;

            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵloadQuery"]()) && (ctx.dataTable = _t.first);
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵloadQuery"]()) && (ctx.agreementUpsertComponent = _t.first);
          }
        },
        decls: 4,
        vars: 3,
        consts: [["class", "modern-list-page", 4, "ngIf"], [3, "onSuccess", "onClose", "onLoadingChange"], ["agreementUpsertComponent", ""], [3, "agreementMasterId", "open", "close", "loadingComplete"], [1, "modern-list-page"], [1, "d-none", "d-md-block"], ["dataTable", ""], [1, "skr-list-card"], [1, "skr-list-card__header"], [1, "skr-list-card__toolbar"], [1, "skr-list-card__actions"], ["type", "button", "class", "skr-list-btn skr-list-btn--primary", 3, "click", 4, "ngIf"], [1, "skr-list-search"], ["aria-hidden", "true", 1, "fas", "fa-search", "skr-list-search__icon"], ["type", "text", 1, "skr-list-search__input", 3, "formControl", "placeholder"], [1, "skr-list-filters"], [1, "row"], [1, "col-12", "col-sm-6", "col-md-4"], [3, "usingLocalStorage", "schoolLevelAndLocationChanged"], [3, "show"], [4, "ngIf"], [1, "d-block", "d-md-none", "mobile-cards-container"], ["class", "skr-list-empty-row", 4, "ngIf"], ["type", "button", 1, "skr-list-btn", "skr-list-btn--primary", 3, "click"], ["aria-hidden", "true", 1, "fas", "fa-plus", "skr-list-btn__icon"], ["class", "skr-list-table-scroll", 4, "ngIf", "ngIfElse"], ["emptyAgreementList", ""], [1, "d-flex", "justify-content-center", "mt-3"], [3, "currentPage", "totalElements", "pageSize", "pageChange"], [1, "skr-list-table-scroll"], [1, "skr-list-table"], [3, "skrSortableColumn", "pageParam", "is-sortable", "skr-list-table__action-col", "sort", 4, "ngFor", "ngForOf"], [4, "ngFor", "ngForOf"], [3, "skrSortableColumn", "pageParam", "sort"], [1, "d-flex", "align-items-center"], ["class", "fas fa-exclamation-triangle school-location-warning-icon mr-2", "style", "color: #ffaa00", 3, "title", 4, "ngIf"], [1, "skr-list-cell-title"], [1, "school-location-names"], [1, "skr-list-status-pill", 3, "ngClass"], [1, "skr-list-table__action-col"], [1, "skr-list-action-group"], ["type", "button", 1, "skr-list-icon-btn", "skr-list-icon-btn--info", 3, "title", "click"], ["aria-hidden", "true", 1, "fas", "fa-eye"], ["type", "button", "class", "skr-list-icon-btn skr-list-icon-btn--edit", 3, "title", "click", 4, "ngIf"], ["type", "button", "class", "skr-list-icon-btn skr-list-icon-btn--danger", 3, "title", "click", 4, "ngIf"], [1, "fas", "fa-exclamation-triangle", "school-location-warning-icon", "mr-2", 2, "color", "#ffaa00", 3, "title"], ["type", "button", 1, "skr-list-icon-btn", "skr-list-icon-btn--edit", 3, "title", "click"], ["aria-hidden", "true", 1, "fas", "fa-pen"], ["type", "button", 1, "skr-list-icon-btn", "skr-list-icon-btn--danger", 3, "title", "click"], ["aria-hidden", "true", 1, "fas", "fa-trash"], [1, "skr-list-empty-row"], ["class", "collapsible-mobile-card mb-2", 3, "is-expanded", 4, "ngFor", "ngForOf"], [1, "collapsible-mobile-card", "mb-2"], [1, "card-mobile-header", 3, "click"], [1, "header-left"], ["pack", "eva", 1, "mr-2", "toggle-chevron", 3, "icon"], ["class", "school-location-warning-icon mr-2", "icon", "alert-triangle-outline", "pack", "eva", "nbTooltipStatus", "warning", 3, "nbTooltip", 4, "ngIf"], [1, "mobile-title"], [1, "status-badge"], ["class", "card-mobile-drawer", 4, "ngIf"], ["icon", "alert-triangle-outline", "pack", "eva", "nbTooltipStatus", "warning", 1, "school-location-warning-icon", "mr-2", 3, "nbTooltip"], [1, "card-mobile-drawer"], [1, "card-mobile-body"], [1, "mobile-meta-grid"], [1, "meta-label"], [1, "meta-value"], [1, "mt-2"], [1, "meta-value-stamp"], [1, "mt-1"], [1, "card-mobile-footer"], ["nbButton", "", "size", "small", "status", "info", 1, "flex-grow-1", 3, "nbSpinner", "click"], ["nbButton", "", "size", "small", "status", "warning", "class", "flex-grow-1", 3, "nbSpinner", "click", 4, "ngIf"], ["nbButton", "", "size", "small", "status", "danger", "class", "flex-grow-1", 3, "nbSpinner", "click", 4, "ngIf"], ["nbButton", "", "size", "small", "status", "warning", 1, "flex-grow-1", 3, "nbSpinner", "click"], ["nbButton", "", "size", "small", "status", "danger", 1, "flex-grow-1", 3, "nbSpinner", "click"]],
        template: function AgreementListComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](0, AgreementListComponent_nb_card_0_Template, 24, 14, "nb-card", 0);

            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "skr-admission-candidate-agreement-upsert", 1, 2);

            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("onSuccess", function AgreementListComponent_Template_skr_admission_candidate_agreement_upsert_onSuccess_1_listener() {
              return ctx.onAgreementUpsertSuccess();
            })("onClose", function AgreementListComponent_Template_skr_admission_candidate_agreement_upsert_onClose_1_listener() {
              return ctx.onAgreementUpsertClose();
            })("onLoadingChange", function AgreementListComponent_Template_skr_admission_candidate_agreement_upsert_onLoadingChange_1_listener($event) {
              return ctx.onAgreementUpsertLoadingChange($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();

            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "skr-admission-candidate-agreement-detail", 3);

            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("close", function AgreementListComponent_Template_skr_admission_candidate_agreement_detail_close_3_listener() {
              return ctx.onCloseAgreementSignatureModal();
            })("loadingComplete", function AgreementListComponent_Template_skr_admission_candidate_agreement_detail_loadingComplete_3_listener($event) {
              return ctx.onAgreementSignatureLoadingComplete($event);
            });

            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
          }

          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx.auth.userPermission[ctx.permissions.view]);

            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);

            _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("agreementMasterId", ctx.agreementMasterId)("open", ctx.openAgreementSignatureModal);
          }
        },
        directives: [_angular_common__WEBPACK_IMPORTED_MODULE_20__.NgIf, _core_components_admission_candidate_agreement_upsert_admission_candidate_agreement_upsert_component__WEBPACK_IMPORTED_MODULE_7__.AdmissionCandidateAgreementUpsertComponent, _core_components_admission_candidate_agreement_detail_admission_candidate_agreement_detail_component__WEBPACK_IMPORTED_MODULE_8__.AdmissionCandidateAgreementDetailComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_18__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_18__.NbCardBodyComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.FormControlDirective, _theme_components_select_options_school_level_and_location_filtered_school_level_and_location_filtered_component__WEBPACK_IMPORTED_MODULE_9__.SchoolLevelAndLocationFilteredComponent, _theme_components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_10__.StatusLoadingComponent, _theme_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_11__.PaginationComponent, _angular_common__WEBPACK_IMPORTED_MODULE_20__.NgForOf, _theme_directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_12__.SortableColumnDirective, _angular_common__WEBPACK_IMPORTED_MODULE_20__.NgClass, _nebular_theme__WEBPACK_IMPORTED_MODULE_18__.NbIconComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_18__.NbTooltipDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_18__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_18__.NbSpinnerDirective],
        pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_19__.TranslatePipe, _angular_common__WEBPACK_IMPORTED_MODULE_20__.DatePipe],
        styles: [".text-wrap-dynamic[_ngcontent-%COMP%] {\n  white-space: normal !important;\n  word-break: break-word !important;\n  overflow-wrap: break-word !important;\n}\n\n.button-action-group[_ngcontent-%COMP%] {\n  display: flex;\n  grid-gap: 0.35rem;\n  gap: 0.35rem;\n}\n\n.school-location-warning-icon[_ngcontent-%COMP%] {\n  display: inline-flex;\n  flex: 0 0 1.25rem;\n  width: 1.25rem;\n  height: 1.25rem;\n  color: #ffaa00;\n  font-size: 1.25rem;\n}\n\n.school-location-names[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  max-width: 20rem;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.add-data-button[_ngcontent-%COMP%] {\n  width: auto;\n}\n\n.empty-table[_ngcontent-%COMP%] {\n  display: none !important;\n}\n\n.card-batch-detail[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 70rem;\n  height: auto;\n  max-height: 90vh;\n}\n\n  .ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n}\n\n\n\n\n\n\n\n.collapsible-mobile-card[_ngcontent-%COMP%] {\n  background: var(--white);\n  border: 1px solid var(--gray-200);\n  border-radius: 0.35rem;\n  box-shadow: var(--shadow-xs);\n  overflow: hidden;\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n\n.collapsible-mobile-card.is-expanded[_ngcontent-%COMP%] {\n  border-color: var(--primary-color);\n  box-shadow: 0 4px 12px rgba(26, 152, 208, 0.08);\n}\n\n.collapsible-mobile-card.is-expanded[_ngcontent-%COMP%]   .card-mobile-header[_ngcontent-%COMP%] {\n  background-color: var(--brand-50);\n}\n\n.collapsible-mobile-card.is-expanded[_ngcontent-%COMP%]   .toggle-chevron[_ngcontent-%COMP%] {\n  color: var(--primary-color);\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-header[_ngcontent-%COMP%] {\n  padding: 0.85rem 1rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  cursor: pointer;\n  user-select: none;\n  background-color: var(--white);\n  transition: background-color 0.2s ease;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex: 1;\n  min-width: 0;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-header[_ngcontent-%COMP%]   .toggle-chevron[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  color: var(--gray-400);\n  transition: color 0.2s ease;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-header[_ngcontent-%COMP%]   .mobile-title[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  font-weight: 600;\n  color: var(--gray-900);\n  margin: 0;\n  line-height: 1.3;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-header[_ngcontent-%COMP%]   .mobile-status-badge[_ngcontent-%COMP%] {\n  font-size: 0.65rem;\n  font-weight: 700;\n  padding: 0.15rem 0.4rem;\n  border-radius: 0.25rem;\n  text-transform: uppercase;\n  white-space: nowrap;\n  background: var(--gray-200);\n  color: var(--gray-900);\n  margin-left: 0.5rem;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-header[_ngcontent-%COMP%]   .mobile-status-badge[data-status=ACTIVE][_ngcontent-%COMP%], .collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-header[_ngcontent-%COMP%]   .mobile-status-badge[data-status=Active][_ngcontent-%COMP%] {\n  background: rgba(18, 183, 106, 0.14);\n  color: var(--success-600);\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-header[_ngcontent-%COMP%]   .mobile-status-badge[data-status=INACTIVE][_ngcontent-%COMP%], .collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-header[_ngcontent-%COMP%]   .mobile-status-badge[data-status=Inactive][_ngcontent-%COMP%] {\n  background: rgba(240, 68, 56, 0.14);\n  color: var(--error-600);\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-drawer[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--gray-200);\n  background-color: var(--white);\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-body[_ngcontent-%COMP%] {\n  padding: 1rem;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-body[_ngcontent-%COMP%]   .mobile-meta-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  grid-gap: 0.75rem;\n  gap: 0.75rem;\n  border-bottom: 1px dashed var(--gray-200);\n  padding-bottom: 0.5rem;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-body[_ngcontent-%COMP%]   .meta-label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.7rem;\n  color: var(--gray-400);\n  margin-bottom: 0.15rem;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-body[_ngcontent-%COMP%]   .meta-value[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: var(--gray-900);\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-body[_ngcontent-%COMP%]   .meta-value-stamp[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: var(--gray-900);\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-footer[_ngcontent-%COMP%] {\n  padding: 0.75rem 1rem;\n  background-color: var(--gray-50);\n  border-top: 1px solid var(--gray-200);\n  display: flex;\n  grid-gap: 0.5rem;\n  gap: 0.5rem;\n}\n\n.collapsible-mobile-card[_ngcontent-%COMP%]   .card-mobile-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  margin: 0 !important;\n}\n\n@media (max-width: 575.98px) {\n  .add-data-button[_ngcontent-%COMP%] {\n    width: 100% !important;\n  }\n\n  .card-mobile-footer[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n}"],
        changeDetection: 0
      });
      /***/
    },

    /***/
    44314:
    /*!***********************************************************************!*\
      !*** ./src/app/pages/admission/agreement/agreement-routing.module.ts ***!
      \***********************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AgreementRoutingModule": function AgreementRoutingModule() {
          return (
            /* binding */
            _AgreementRoutingModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! @angular/router */
      29535);
      /* harmony import */


      var _agreement_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./agreement.component */
      97694);
      /* harmony import */


      var _agreement_list_agreement_list_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ./agreement-list/agreement-list.component */
      24);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! @angular/core */
      42741);

      var routes = [{
        path: '',
        component: _agreement_component__WEBPACK_IMPORTED_MODULE_0__.AgreementComponent,
        children: [{
          path: '',
          component: _agreement_list_agreement_list_component__WEBPACK_IMPORTED_MODULE_1__.AgreementListComponent,
          data: {
            breadcrumb: {
              label: 'menu.admission.agreement',
              info: 'file-text-outline'
            }
          }
        }]
      }];

      var _AgreementRoutingModule = /*#__PURE__*/_createClass(function _AgreementRoutingModule() {
        _classCallCheck(this, _AgreementRoutingModule);
      });

      _AgreementRoutingModule.ɵfac = function AgreementRoutingModule_Factory(t) {
        return new (t || _AgreementRoutingModule)();
      };

      _AgreementRoutingModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineNgModule"]({
        type: _AgreementRoutingModule
      });
      _AgreementRoutingModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
        imports: [[_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)], _angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsetNgModuleScope"](_AgreementRoutingModule, {
          imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
          exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
        });
      })();
      /***/

    },

    /***/
    97694:
    /*!******************************************************************!*\
      !*** ./src/app/pages/admission/agreement/agreement.component.ts ***!
      \******************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AgreementComponent": function AgreementComponent() {
          return (
            /* binding */
            _AgreementComponent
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

      var _AgreementComponent = /*#__PURE__*/function () {
        function _AgreementComponent() {
          _classCallCheck(this, _AgreementComponent);
        }

        return _createClass(_AgreementComponent, [{
          key: "ngOnInit",
          value: function ngOnInit() {}
        }]);
      }();

      _AgreementComponent.ɵfac = function AgreementComponent_Factory(t) {
        return new (t || _AgreementComponent)();
      };

      _AgreementComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
        type: _AgreementComponent,
        selectors: [["skr-agreement"]],
        decls: 1,
        vars: 0,
        template: function AgreementComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "router-outlet");
          }
        },
        directives: [_angular_router__WEBPACK_IMPORTED_MODULE_1__.RouterOutlet],
        styles: [""],
        changeDetection: 0
      });
      /***/
    },

    /***/
    49556:
    /*!***************************************************************!*\
      !*** ./src/app/pages/admission/agreement/agreement.module.ts ***!
      \***************************************************************/

    /***/
    function _(__unused_webpack_module, __webpack_exports__, __webpack_require__) {
      "use strict";

      __webpack_require__.r(__webpack_exports__);
      /* harmony export */


      __webpack_require__.d(__webpack_exports__, {
        /* harmony export */
        "AgreementModule": function AgreementModule() {
          return (
            /* binding */
            _AgreementModule
          );
        }
        /* harmony export */

      });
      /* harmony import */


      var _agreement_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(
      /*! ./agreement-routing.module */
      44314);
      /* harmony import */


      var _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(
      /*! ../admission-shared.module */
      28483);
      /* harmony import */


      var _theme_theme_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(
      /*! ../../../@theme/theme.module */
      1230);
      /* harmony import */


      var _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(
      /*! @ckeditor/ckeditor5-angular */
      1544);
      /* harmony import */


      var _core_components_admission_candidate_agreement_detail_admission_candidate_agreement_detail_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(
      /*! ../../../@core/components/admission-candidate-agreement-detail/admission-candidate-agreement-detail.module */
      8266);
      /* harmony import */


      var _core_components_admission_candidate_agreement_upsert_admission_candidate_agreement_upsert_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(
      /*! ../../../@core/components/admission-candidate-agreement-upsert/admission-candidate-agreement-upsert.module */
      30934);
      /* harmony import */


      var _nebular_theme__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(
      /*! @nebular/theme */
      53881);
      /* harmony import */


      var _agreement_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(
      /*! ./agreement.component */
      97694);
      /* harmony import */


      var _agreement_list_agreement_list_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(
      /*! ./agreement-list/agreement-list.component */
      24);
      /* harmony import */


      var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(
      /*! @angular/core */
      42741); // Components


      var _AgreementModule = /*#__PURE__*/_createClass(function _AgreementModule() {
        _classCallCheck(this, _AgreementModule);
      });

      _AgreementModule.ɵfac = function AgreementModule_Factory(t) {
        return new (t || _AgreementModule)();
      };

      _AgreementModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineNgModule"]({
        type: _AgreementModule
      });
      _AgreementModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineInjector"]({
        imports: [[_agreement_routing_module__WEBPACK_IMPORTED_MODULE_0__.AgreementRoutingModule, _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__.AdmissionSharedModule, _theme_theme_module__WEBPACK_IMPORTED_MODULE_2__.ThemeModule, _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_8__.CKEditorModule, _core_components_admission_candidate_agreement_detail_admission_candidate_agreement_detail_module__WEBPACK_IMPORTED_MODULE_3__.AdmissionCandidateAgreementDetailModule, _core_components_admission_candidate_agreement_upsert_admission_candidate_agreement_upsert_module__WEBPACK_IMPORTED_MODULE_4__.AdmissionCandidateAgreementUpsertModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbTooltipModule]]
      });

      (function () {
        (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵsetNgModuleScope"](_AgreementModule, {
          declarations: [_agreement_component__WEBPACK_IMPORTED_MODULE_5__.AgreementComponent, _agreement_list_agreement_list_component__WEBPACK_IMPORTED_MODULE_6__.AgreementListComponent],
          imports: [_agreement_routing_module__WEBPACK_IMPORTED_MODULE_0__.AgreementRoutingModule, _admission_shared_module__WEBPACK_IMPORTED_MODULE_1__.AdmissionSharedModule, _theme_theme_module__WEBPACK_IMPORTED_MODULE_2__.ThemeModule, _ckeditor_ckeditor5_angular__WEBPACK_IMPORTED_MODULE_8__.CKEditorModule, _core_components_admission_candidate_agreement_detail_admission_candidate_agreement_detail_module__WEBPACK_IMPORTED_MODULE_3__.AdmissionCandidateAgreementDetailModule, _core_components_admission_candidate_agreement_upsert_admission_candidate_agreement_upsert_module__WEBPACK_IMPORTED_MODULE_4__.AdmissionCandidateAgreementUpsertModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbTooltipModule]
        });
      })();
      /***/

    }
  }]);
})();