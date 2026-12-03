(self["webpackChunksokrates_admission_frontend"] = self["webpackChunksokrates_admission_frontend"] || []).push([["main"],{

/***/ 98255:
/*!*******************************************************!*\
  !*** ./$_lazy_route_resources/ lazy namespace object ***!
  \*******************************************************/
/***/ (function(module) {

function webpackEmptyAsyncContext(req) {
	// Here Promise.resolve().then() is used instead of new Promise() to prevent
	// uncaught exception popping up in devtools
	return Promise.resolve().then(function() {
		var e = new Error("Cannot find module '" + req + "'");
		e.code = 'MODULE_NOT_FOUND';
		throw e;
	});
}
webpackEmptyAsyncContext.keys = function() { return []; };
webpackEmptyAsyncContext.resolve = webpackEmptyAsyncContext;
webpackEmptyAsyncContext.id = 98255;
module.exports = webpackEmptyAsyncContext;

/***/ }),

/***/ 66948:
/*!******************************************!*\
  !*** ./src/app/@core/api/api.service.ts ***!
  \******************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ApiService": function() { return /* binding */ ApiService; }
/* harmony export */ });
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common/http */ 31887);
/* harmony import */ var _utils_config_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/config.service */ 95698);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ 32812);
/* harmony import */ var rxjs_internal_BehaviorSubject__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs/internal/BehaviorSubject */ 18477);
/* harmony import */ var rxjs_internal_BehaviorSubject__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(rxjs_internal_BehaviorSubject__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _utils_local_storage_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/local-storage.service */ 74216);









class ApiService {
    constructor(http, router, localStorageService, configService) {
        this.http = http;
        this.router = router;
        this.localStorageService = localStorageService;
        this.configService = configService;
    }
    get(service, url, params = {}, auth = true, real = false, options = {}) {
        const apiUrl = this.configService.getApiUrl(service, url);
        return this.localStorageService.getItem(real ?
            _utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService.localStorage.token_real :
            _utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService.localStorage.token)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.switchMap)(token => {
            if (!token) {
                return new rxjs_internal_BehaviorSubject__WEBPACK_IMPORTED_MODULE_3__.BehaviorSubject(false);
            }
            const $params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_4__.HttpParams({
                fromObject: params,
            });
            // for (const param in params) {
            //   if (params.hasOwnProperty(param) && !!params[param]) {
            //     $params = $params.set(param, params[param]);
            //   }
            // }
            // @ts-ignore
            return this.http.get(apiUrl, Object.assign({ headers: new _angular_common_http__WEBPACK_IMPORTED_MODULE_4__.HttpHeaders({
                    'Authorization': 'Bearer ' + token,
                }), params: $params }, options));
        }));
    }
    post(service, url, body = {}, auth = true, real = false, options = {}) {
        const apiUrl = this.configService.getApiUrl(service, url);
        return this.localStorageService.getItem(_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService.localStorage.token)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.switchMap)(token => {
            if (!token) {
                return new rxjs_internal_BehaviorSubject__WEBPACK_IMPORTED_MODULE_3__.BehaviorSubject(false);
            }
            // @ts-ignore
            return this.http.post(apiUrl, body, Object.assign({ headers: new _angular_common_http__WEBPACK_IMPORTED_MODULE_4__.HttpHeaders({
                    'Authorization': 'Bearer ' + token,
                }) }, options));
        }));
    }
    postExport(url, body = {}, options = {}) {
        const apiUrl = this.configService.getExportUrl(url);
        return this.localStorageService.getItem(_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService.localStorage.token)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.switchMap)(token => {
            if (!token) {
                return new rxjs_internal_BehaviorSubject__WEBPACK_IMPORTED_MODULE_3__.BehaviorSubject(false);
            }
            // @ts-ignore
            return this.http.post(apiUrl, body, Object.assign({ headers: new _angular_common_http__WEBPACK_IMPORTED_MODULE_4__.HttpHeaders({
                    'Authorization': 'Bearer ' + token,
                }) }, options));
        }));
    }
    patch(service, url, body = {}, auth = true) {
        const apiUrl = this.configService.getApiUrl(service, url);
        return this.localStorageService.getItem(_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService.localStorage.token)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.switchMap)(token => {
            if (!token) {
                return new rxjs_internal_BehaviorSubject__WEBPACK_IMPORTED_MODULE_3__.BehaviorSubject(false);
            }
            return this.http.patch(apiUrl, body, {
                headers: new _angular_common_http__WEBPACK_IMPORTED_MODULE_4__.HttpHeaders({
                    'Authorization': 'Bearer ' + token,
                }),
            });
        }));
    }
    put(service, url, body = {}, auth = true) {
        const apiUrl = this.configService.getApiUrl(service, url);
        return this.localStorageService.getItem(_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService.localStorage.token)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.switchMap)(token => {
            if (!token) {
                return new rxjs_internal_BehaviorSubject__WEBPACK_IMPORTED_MODULE_3__.BehaviorSubject(false);
            }
            return this.http.put(apiUrl, body, {
                headers: new _angular_common_http__WEBPACK_IMPORTED_MODULE_4__.HttpHeaders({
                    'Authorization': 'Bearer ' + token,
                }),
            });
        }));
    }
    delete(service, url) {
        const apiUrl = this.configService.getApiUrl(service, url);
        return this.localStorageService.getItem(_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService.localStorage.token)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.switchMap)(token => {
            if (!token) {
                return new rxjs_internal_BehaviorSubject__WEBPACK_IMPORTED_MODULE_3__.BehaviorSubject(false);
            }
            return this.http.delete(apiUrl, {
                headers: new _angular_common_http__WEBPACK_IMPORTED_MODULE_4__.HttpHeaders({
                    'Authorization': 'Bearer ' + token,
                }),
            });
        }));
    }
    generatePdfEc2(exportData) {
        let protocol = 'http';
        if (this.configService.getConfig('pdf.secure')) {
            protocol = 'https';
        }
        const url = `${protocol}://${this.configService.getConfig('pdf.url')}/export-pdf`;
        return this.http.post(url, exportData, {
            responseType: 'blob',
        });
    }
}
ApiService.ɵfac = function ApiService_Factory(t) { return new (t || ApiService)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_4__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_1__.LocalStorageService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService)); };
ApiService.ɵprov = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjectable"]({ token: ApiService, factory: ApiService.ɵfac, providedIn: 'root' });


/***/ }),

/***/ 20586:
/*!*******************************************!*\
  !*** ./src/app/@core/api/auth.service.ts ***!
  \*******************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AuthService": function() { return /* binding */ AuthService; }
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 65353);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/common/http */ 31887);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ 6006);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! rxjs */ 58538);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! rxjs */ 267);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! rxjs/operators */ 88561);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! rxjs/operators */ 32812);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! rxjs/operators */ 14089);
/* harmony import */ var rxjs_internal_BehaviorSubject__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! rxjs/internal/BehaviorSubject */ 18477);
/* harmony import */ var rxjs_internal_BehaviorSubject__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(rxjs_internal_BehaviorSubject__WEBPACK_IMPORTED_MODULE_11__);
/* harmony import */ var _utils_config_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/config.service */ 95698);
/* harmony import */ var _data_roles__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../data/roles */ 61871);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../environments/environment */ 24766);
/* harmony import */ var _data_permissions__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../data/permissions */ 19414);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _utils_local_storage_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../utils/local-storage.service */ 74216);
/* harmony import */ var _api_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./api.service */ 66948);















class AuthService {
    constructor(http, router, route, configService, localStorageService, apiService) {
        this.http = http;
        this.router = router;
        this.route = route;
        this.configService = configService;
        this.localStorageService = localStorageService;
        this.apiService = apiService;
        // private service = 'auth';
        // private urlAuthV1 = '/v1';
        this.service = 'auth-http';
        this.urlAuthV1 = '/v2';
        // private serviceHttp = 'auth-http';
        // private urlAuthV2 = '/v2';
        this.loadingFull = new rxjs__WEBPACK_IMPORTED_MODULE_6__.Subject();
        this.userIsSuperAdmin = this._checkRole(_data_roles__WEBPACK_IMPORTED_MODULE_1__.ROLE.superadmin).toPromise();
        this.userRole = {};
        this.userPermission = {};
        // Cache untuk check() method
        this.checkCache = null;
        this.CHECK_CACHE_DURATION_MS = 5000; // Cache 5 detik (fallback jika tidak ada exp dari API)
        // List of callers yang TIDAK boleh menggunakan cache (harus selalu hit API)
        this.NO_CACHE_CALLERS = [
        // Add caller names here that should always hit API
        // Example: 'my-component', 'profile-page', etc.
        ];
        this._uniqueUserAccess = (userAccess) => {
            const set = new Set();
            return userAccess.filter((o) => !set.has(o['school_location_id'] + o['school_level_id']) &&
                set.add(o['school_location_id'] + o['school_level_id']));
        };
        this.sessionExpiredHandled = false;
    }
    getTokenMonolith() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
            return yield this.localStorageService.getItem(_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService.localStorage.token_monolith).toPromise();
        });
    }
    httpOptionWithTokenMonolith(param = null) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
            const token = yield this.getTokenMonolith();
            return {
                headers: new _angular_common_http__WEBPACK_IMPORTED_MODULE_8__.HttpHeaders({
                    // 'Content-Type':  'application/json',
                    Authorization: 'Bearer ' + token,
                    // 'session': this.getSessionId() || '1'
                }),
                params: param,
            };
        });
    }
    httpOptionWithToken(param = null) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
            const token = yield this.localStorageService.getItem(_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService.localStorage.token).toPromise();
            return {
                headers: new _angular_common_http__WEBPACK_IMPORTED_MODULE_8__.HttpHeaders({
                    // 'Content-Type':  'application/json',
                    Authorization: 'Bearer ' + token,
                    // 'session': this.getSessionId() || '1'
                }),
                params: param,
            };
        });
    }
    setToken(token, real = false) {
        // tslint:disable-next-line:no-console
        // console.log('token', token);
        this.configService.setConfig(_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService.localStorage.token, token.token);
        if (real) {
            return this.localStorageService.setItem(_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService.localStorage.token, token.token).pipe((a) => this.localStorageService.setItem(_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService.localStorage.token_real, token.token), (b) => this.localStorageService.setItem(_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService.localStorage.token_expires_in, token.expires_in));
        }
        return this.localStorageService
            .setItem(_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService.localStorage.token, token.token)
            .pipe((a) => this.localStorageService.setItem(_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService.localStorage.token_expires_in, token.expires_in));
    }
    setTokenMonolith(token) {
        return this.localStorageService.setItem(_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService.localStorage.token_monolith, token.access_token);
    }
    getToken(real = false) {
        if (real) {
            return this.localStorageService.getItem(_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService.localStorage.token_real);
        }
        return this.localStorageService.getItem(_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService.localStorage.token);
    }
    getTokenExpiresIn() {
        return this.localStorageService.getItem(_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService.localStorage.token_expires_in);
    }
    setLanguage(lang = 'id', real = false) {
        if (real) {
            return this.localStorageService.setItem('lang', lang).pipe((a) => this.localStorageService.setItem('lang', lang));
        }
        return this.localStorageService.setItem('lang', lang);
    }
    getLanguage() {
        return this.localStorageService.getItem('lang');
    }
    setUser(user, real = false) {
        if (real) {
            return this.localStorageService
                .setItem('auth.user', user)
                .pipe((a) => this.localStorageService.setItem('auth.user_real', user));
        }
        return this.localStorageService.setItem('auth.user', user);
    }
    getUser(real = false) {
        if (real) {
            return this.localStorageService.getItem('auth.user_real');
        }
        return this.localStorageService.getItem('auth.user');
    }
    setProducts(products) {
        return this.localStorageService.setItem('products', products);
    }
    getProducts() {
        return this.localStorageService.getItem('products');
    }
    setRoles(roles, real = false) {
        if (real) {
            return this.localStorageService
                .setItem('auth.roles', roles)
                .pipe((a) => this.localStorageService.setItem('auth.roles_real', roles));
        }
        return this.localStorageService.setItem('auth.roles', roles);
    }
    /**
     * jangan gunakan ini selain pages.component.ts / header
     * @param role
     * @param real
     */
    _checkRole(role, real = false) {
        if (real) {
            return this.localStorageService.getItem('auth.roles_real').pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_9__.map)((roles) => {
                const regex = new RegExp(roles.join('|'), 'i');
                return regex.test(role);
            }));
        }
        return this.localStorageService.getItem('auth.roles').pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_9__.map)((roles) => {
            // Eko : Menghindari error di sisi front end untuk meningkatkan load page
            if (roles !== null && roles.length > 0) {
                this._setUserRole(roles);
                const regex = new RegExp(roles.join('|'), 'i');
                return regex.test(role);
            }
            else {
                roles = null;
                this._setUserRole(roles);
                const regex = new RegExp(roles.join('|'), 'i');
                return regex.test(role);
                // return false;
            }
        }));
    }
    _setUserRole(roles) {
        if (roles !== null) {
            this.userRole = Object.assign({}, ...roles.map((role) => ({
                [role]: true,
            })));
        }
    }
    _setUserPermission(isSuperAdmin, permissions) {
        if (isSuperAdmin) {
            for (const permission of permissions) {
                this.userPermission[permission.permission_name] = true;
            }
        }
        else {
            for (const permission in permissions) {
                if (permission && permissions[permission] === true) {
                    this.userPermission[permission] = true;
                }
            }
        }
    }
    setRolesAndPermissions(rolesAndPermissions) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
            return this.localStorageService.setItem('auth.roles_permissions', rolesAndPermissions).toPromise();
        });
    }
    checkUserHasRoles(roles, logical = 'or') {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
            const isSuperAdmin = yield this.userIsSuperAdmin;
            if (isSuperAdmin) {
                return true;
            }
            return this.localStorageService
                .getItem('auth.roles_permissions')
                .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_9__.map)((rolesPermissions) => {
                if (logical === 'or') {
                    return rolesPermissions.some((i) => roles.includes(i.role_name));
                }
                return rolesPermissions.every((i) => roles.includes(i.role_name));
            }))
                .toPromise();
        });
    }
    checkUserHasPermissions(permissions, logical = 'or') {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
            const isSuperAdmin = yield this.userIsSuperAdmin;
            if (isSuperAdmin) {
                return true;
            }
            return this.localStorageService
                .getItem('auth.roles_permissions')
                .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_9__.map)((rolesPermissions) => {
                if (logical === 'or') {
                    return rolesPermissions.some((i) => permissions.includes(i.permission_name));
                }
                return rolesPermissions.every((i) => permissions.includes(i.permission_name));
            }))
                .toPromise();
        });
    }
    getUserAccess() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
            return this.localStorageService
                .getItem('auth.roles_permissions')
                .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_9__.map)((rolesPermissions) => {
                return this._uniqueUserAccess(rolesPermissions.map((i) => {
                    return {
                        school_location_id: i.school_location_id,
                        school_level_id: i.school_level_id,
                    };
                }));
            }))
                .toPromise();
        });
    }
    getUserAccessV2() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
            return this.localStorageService
                .getItem('auth.user.access')
                .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_9__.map)((userAccess) => {
                const result = [];
                if (userAccess) {
                    const schoolLocations = userAccess.school_location;
                    const schoolLevels = userAccess.school_level;
                    if (schoolLocations && schoolLocations.length > 0) {
                        const locationIds = schoolLocations.map((location) => parseInt(location, 10));
                        // Jika hanya ada satu tingkat sekolah, gunakan nilai pertama untuk semua lokasi
                        const levelId = schoolLevels.length === 1 ? parseInt(schoolLevels[0], 10) : null;
                        // Buat objek hasil untuk setiap lokasi sekolah
                        locationIds.forEach((locationId) => {
                            result.push({
                                school_location_id: locationId,
                                school_level_id: levelId,
                            });
                        });
                    }
                }
                return result;
            }))
                .toPromise();
        });
    }
    filterItemsByUserAccess(items) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
            if (items.length === 0) {
                return [];
            }
            if (!items[0].hasOwnProperty('school_location_id') || !items[0].hasOwnProperty('school_level_id')) {
                throw new Error(`object ga punya property school_location_id! ${JSON.stringify(items[0])}`);
            }
            if (yield this.userIsSuperAdmin) {
                return items;
            }
            const userAccess = yield this.getUserAccessV2();
            if (userAccess.length === 0) {
                return items;
            }
            const results = items.filter((i) => {
                return userAccess.find((j) => Number(j.school_location_id) === Number(i.school_location_id) &&
                    Number(j.school_level_id) === Number(i.school_level_id));
            });
            if (results.length === 0) {
                return items;
            }
            return results;
        });
    }
    /**
     * ambil list school_location_id & school_level_id dari role
     * @param roles
     * @param logical
     */
    getUserAccessByRoles(roles, logical = 'or') {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
            return this.localStorageService
                .getItem('auth.roles_permissions')
                .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_9__.map)((rolesPermissions) => {
                return Object.assign({}, ...roles.map((role) => ({
                    [role]: this._uniqueUserAccess(rolesPermissions
                        .filter((i) => i.role_name === role)
                        .map((i) => {
                        return {
                            school_location_id: i.school_location_id,
                            school_level_id: i.school_level_id,
                        };
                    })),
                })));
            }))
                .toPromise();
        });
    }
    saveLoginInfoToLocalStorage(data) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
            this.localStorageService.setItem('auth.user.access', data.access).subscribe((response) => { }, (error) => {
                console.error(error);
            });
            this.localStorageService.setItem('auth.user.permissions', data.permissions).subscribe((response) => { }, (error) => {
                console.error(error);
            });
            this.localStorageService.setItem('auth.user.permission_roles', data.permissions_roles).subscribe((response) => { }, (error) => {
                console.error(error);
            });
            this.localStorageService.setItem('auth.user.roles', data.roles).subscribe((response) => { }, (error) => {
                console.error(error);
            });
            this.localStorageService.setItem('auth.user.token', data.token).subscribe((response) => { }, (error) => {
                console.error(error);
            });
            this.localStorageService.setItem('auth.user.token_next', data.token_next).subscribe((response) => { }, (error) => {
                console.error(error);
            });
            this.localStorageService.setItem('auth.user.info', data.user).subscribe((response) => { }, (error) => {
                console.error(error);
            });
        });
    }
    setSokratesMultitenantData(data) {
        return this.localStorageService.setItem('sokrates_multitenant', data);
    }
    getSokratesMultitenantData() {
        return this.localStorageService.getItem('sokrates_multitenant');
    }
    captcha() {
        const url = this.configService.getApiUrl(this.service, `${this.urlAuthV1}/captcha`);
        return this.http.get(url);
    }
    validateCaptcha(data) {
        const url = this.configService.getApiUrl(this.service, `${this.urlAuthV1}/validate-captcha`);
        return this.http.post(url, data);
    }
    login(data) {
        const url = this.configService.getApiUrl(this.service, `${this.urlAuthV1}/login-admission/customer/auth/login-direct`);
        return this.http.post(url, data);
    }
    resendAdmissionVerificationEmail(data) {
        const url = this.configService.getApiUrl(this.service, `${this.urlAuthV1}/email/resend-verification`);
        return this.http.post(url, data);
    }
    verifyMFA(token, tokenType, username, password) {
        const url = this.configService.getApiUrl(this.service, `${this.urlAuthV1}/authless/verify-mfa`);
        // const url = 'http://localhost:3000/auth-http/v2/authless/verify-mfa';
        return this.http.post(url, {
            token: token,
            token_type: tokenType,
            username: username,
            password: password,
            client_url: this.configService.getConfig('client.hostname'),
        });
    }
    registerPpdb(data) {
        const url = this.configService.getApiUrl(this.service, `${this.urlAuthV1}/register/ppdb`);
        return this.http.post(url, data);
    }
    registerPpdbMonolith(data) {
        const url = this.configService.getClientUrl().concat(`/customer/authless/registration/ppdb`);
        return this.http.post(url, data);
    }
    loginByToken() {
        // return this.apiService.post(this.service, `${this.urlAuthV1}/login/token`);
        return this.apiService.post(this.service, `${this.urlAuthV1}/login-admission/login/token`);
    }
    switchAccount(data) {
        const url = this.configService.getApiUrl(this.service, `${this.urlAuthV1}/switch-account`);
        return this.getToken(true).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_10__.switchMap)((token) => {
            if (!token) {
                return new rxjs_internal_BehaviorSubject__WEBPACK_IMPORTED_MODULE_11__.BehaviorSubject(false);
            }
            return this.http.post(url, data, {
                headers: new _angular_common_http__WEBPACK_IMPORTED_MODULE_8__.HttpHeaders({
                    Authorization: 'Bearer ' + token,
                }),
            });
        }));
    }
    loginSelect(data, real = false) {
        var _a, _b;
        // set student_ids string jadi array
        if (typeof ((_a = data.user) === null || _a === void 0 ? void 0 : _a.student_ids) === 'string') {
            data.user.student_ids = (_b = data.user) === null || _b === void 0 ? void 0 : _b.student_ids.split(';').map((i) => +i);
        }
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_12__.from)(new Promise((resolve) => (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
            var _c;
            // set auth data
            yield this.setLanguage(((_c = data.setting) === null || _c === void 0 ? void 0 : _c.lang) ? data.setting.lang : 'id', real);
            yield this.setToken(data.token, real).toPromise();
            yield this.setTokenMonolith(data.token).toPromise();
            yield this.setUser(data.user, real).toPromise();
            yield this.setRoles(data.roles, real);
            yield this.setProducts(data.products);
            this.userIsSuperAdmin = this._checkRole(_data_roles__WEBPACK_IMPORTED_MODULE_1__.ROLE.superadmin).toPromise();
            // set others data
            yield this.setSokratesMultitenantData(data.sokrates_multitenant).toPromise();
            resolve(true);
        })));
    }
    /**
     * Check if cached result is still valid
     */
    isCheckCacheValid() {
        if (!this.checkCache) {
            return false;
        }
        const now = Date.now();
        let isValid;
        // If we have expiresAt from API response, use it
        if (this.checkCache.expiresAt) {
            isValid = now < this.checkCache.expiresAt;
            if (!isValid) {
                // console.log('[AuthService] Cache expired based on API exp');
            }
        }
        else {
            // Fallback to time-based cache duration
            isValid = now - this.checkCache.timestamp < this.CHECK_CACHE_DURATION_MS;
            if (!isValid) {
                // console.log('[AuthService] Cache expired based on duration');
            }
        }
        if (!isValid) {
            this.checkCache = null;
        }
        return isValid;
    }
    /**
     * Get cached result if available and valid
     */
    getCheckCachedResult() {
        if (this.isCheckCacheValid() && this.checkCache) {
            // console.log('[AuthService] Using cached result for check()');
            return this.checkCache.result;
        }
        return null;
    }
    /**
     * Cache the check() result
     * @param result - Result to cache
     * @param exp - Optional expiration timestamp from API (in seconds, Unix timestamp)
     */
    cacheCheckResult(result, exp) {
        const now = Date.now();
        let expiresAt;
        if (exp) {
            // Convert exp (Unix timestamp in seconds) to milliseconds
            expiresAt = exp * 1000;
            const expiresInSeconds = Math.floor((expiresAt - now) / 1000);
            // console.log(`[AuthService] Cached check() result (expires in ${expiresInSeconds}s based on API exp)`);
        }
        else {
            // console.log(
            //   `[AuthService] Cached check() result (expires in ${
            //     this.CHECK_CACHE_DURATION_MS / 1000
            //   }s based on default duration)`,
            // );
        }
        this.checkCache = {
            result,
            timestamp: now,
            expiresAt,
        };
    }
    /**
     * Clear check() cache
     */
    clearCheckCache() {
        this.checkCache = null;
        // console.log('[AuthService] Check cache cleared');
    }
    /**
     * Check user authentication status
     * @param caller - Name of the caller (for logging and cache control)
     * @returns Observable with user data
     */
    check(caller) {
        const url = this.configService.getApiUrl(this.service, `${this.urlAuthV1}/me`);
        // tslint:disable-next-line:no-console
        // console.log('[AuthService] check() called by:', caller);
        // Check if this caller should bypass cache
        const shouldBypassCache = this.NO_CACHE_CALLERS.includes(caller);
        if (shouldBypassCache) {
            // console.log(`[AuthService] Bypassing cache for caller: ${caller} (configured to always hit API)`);
        }
        else {
            // Check cache first (for guards and other callers)
            const cachedResult = this.getCheckCachedResult();
            if (cachedResult !== null) {
                return (0,rxjs__WEBPACK_IMPORTED_MODULE_13__.of)(cachedResult);
            }
        }
        // If not cached or bypass cache, call API
        // console.log(`[AuthService] Calling API /me for: ${caller}`);
        return this.getToken().pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_10__.switchMap)((token) => {
            // tslint:disable-next-line:no-console
            // console.log('token CHECK', token);
            var _a;
            if (!token) {
                return new rxjs_internal_BehaviorSubject__WEBPACK_IMPORTED_MODULE_11__.BehaviorSubject(false);
            }
            // Local dummy session — skip /me API
            if (_environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.local && token === ((_a = _environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.dummyAuth) === null || _a === void 0 ? void 0 : _a.token)) {
                this.ensureDummyPermissions();
                const dummyCheck = {
                    status: true,
                    data: {
                        exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24,
                        // Some pages read profile.tenant_uuid from check() data root
                        tenant_uuid: _environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.dummyAuth.tenantUuid,
                        user: {
                            user_id: 1,
                            username: _environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.dummyAuth.username,
                            email: 'admin@local.dev',
                            name: 'Local Admin',
                            tenant_uuid: _environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.dummyAuth.tenantUuid,
                            blocked: false,
                            canceled: false,
                        },
                        roles: [_data_roles__WEBPACK_IMPORTED_MODULE_1__.ROLE.admin, _data_roles__WEBPACK_IMPORTED_MODULE_1__.ROLE.superadmin],
                    },
                };
                this.cacheCheckResult(dummyCheck, dummyCheck.data.exp);
                return (0,rxjs__WEBPACK_IMPORTED_MODULE_13__.of)(dummyCheck);
            }
            return this.http.get(url, {
                headers: new _angular_common_http__WEBPACK_IMPORTED_MODULE_8__.HttpHeaders({
                    Authorization: 'Bearer ' + token,
                }),
            });
        }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_14__.tap)((res) => {
            var _a;
            // Cache the result if not bypassing cache
            if (!shouldBypassCache && res && res.status) {
                const exp = (_a = res.data) === null || _a === void 0 ? void 0 : _a.exp;
                this.cacheCheckResult(res, exp);
            }
        }));
    }
    isDummyLocalSession(token) {
        var _a;
        if (!_environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.local || !((_a = _environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.dummyAuth) === null || _a === void 0 ? void 0 : _a.token)) {
            return false;
        }
        let stored = null;
        try {
            stored = this.configService.getConfig('auth.token') || localStorage.getItem('auth.token');
        }
        catch (_b) {
            stored = null;
        }
        return (token || stored) === _environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.dummyAuth.token;
    }
    /** Grant every known permission for local dummy sessions (*ngIf gates). */
    ensureDummyPermissions() {
        if (!_environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.local || !_environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.dummyAuth) {
            return;
        }
        const dummyPermissionList = Object.values(_data_permissions__WEBPACK_IMPORTED_MODULE_3__)
            .filter((value) => typeof value === 'string')
            .map((permission_name) => ({ permission_name }));
        this.userPermission = {};
        this._setUserPermission(true, dummyPermissionList);
        this.userIsSuperAdmin = Promise.resolve(true);
    }
    refresh() {
        return this.apiService.get(this.service, `${this.urlAuthV1}/refresh`);
    }
    logout() {
        this.clearCheckCache(); // Clear cache on logout
        this.localStorageService.clear();
        window.location.reload();
    }
    /**
     * Forces logout when either the admission (microservice) token or the
     * monolith token has expired (401), since a valid session requires both.
     */
    forceLogoutSessionExpired() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
            if (this.sessionExpiredHandled) {
                return;
            }
            this.sessionExpiredHandled = true;
            const Swal = (yield Promise.resolve(/*! import() */).then(__webpack_require__.t.bind(__webpack_require__, /*! sweetalert2 */ 3420, 23))).default;
            const lang = (yield this.getLanguage().toPromise()) || 'id';
            const t = lang === 'id'
                ? { title: 'Sesi Berakhir', text: 'Sesi Anda telah berakhir. Silakan login kembali.', confirm: 'OK' }
                : { title: 'Session Expired', text: 'Your session has expired. Please log in again.', confirm: 'OK' };
            yield Swal.fire({
                icon: 'warning',
                title: t.title,
                text: t.text,
                confirmButtonText: t.confirm,
                allowOutsideClick: false,
                allowEscapeKey: false,
            });
            this.logout();
        });
    }
    interceptAutoLogin() {
        this.route.queryParams.subscribe((res) => {
            if (res.token) {
                this.loadingFull.next(true);
                this.setToken({
                    token: res.token,
                    expires_in: null,
                }, true)
                    .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_10__.switchMap)(() => this.loginByToken()))
                    .subscribe((res2) => (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
                    if (res2.status) {
                        yield this.saveLoginInfoToLocalStorage(res2.data);
                        this.loginSelect(res2.data, true).subscribe(() => {
                            if (res.redirect_to) {
                                this.router.navigate([res.redirect_to]);
                            }
                            else {
                                this.router.navigate(['/pages']);
                            }
                        });
                    }
                    else {
                        this.loadingFull.next(false);
                    }
                }), (err2) => {
                    this.loadingFull.next(false);
                });
            }
        });
    }
    getUsers(params, real = false) {
        return this.apiService.get(this.service, `${this.urlAuthV1}/users`, params, true, real);
    }
    getUserDetail(id) {
        return this.apiService.get(this.service, `${this.urlAuthV1}/users/${id}`);
    }
    createUser(role) {
        return this.apiService.post(this.service, `${this.urlAuthV1}/users`, role);
    }
    getRoles(params, real = false) {
        return this.apiService.get(this.service, `${this.urlAuthV1}/roles`, params, true, real);
    }
    getRole(id) {
        return this.apiService.get(this.service, `${this.urlAuthV1}/roles/${id}`);
    }
    createRole(role) {
        return this.apiService.post(this.service, `${this.urlAuthV1}/roles`, role);
    }
    updateRole(role) {
        return this.apiService.patch(this.service, `${this.urlAuthV1}/roles/${role.role_id}`, role);
    }
    deleteRole(id) {
        return this.apiService.delete(this.service, `${this.urlAuthV1}/roles/${id}`);
    }
    accountCheckEmail(email) {
        return this.apiService.get(this.service, `${this.urlAuthV1}/account/check/email`, {
            email,
        });
    }
    accountCheckUsername(username) {
        return this.apiService.get(this.service, `${this.urlAuthV1}/account/check/username`, {
            username,
        });
    }
    accountProfileGet() {
        return this.apiService.get(this.service, `${this.urlAuthV1}/account/profile`);
    }
    accountProfileUpdate(user) {
        return this.apiService.post(this.service, `${this.urlAuthV1}/account/profile`, user);
    }
    changePassword(param) {
        return this.apiService.post(this.service, `${this.urlAuthV1}/account/change-password`, param);
    }
    resetCandidatePassword(param) {
        return this.apiService.post(this.service, `${this.urlAuthV1}/users/reset-candidate-password`, param);
    }
    userPermissionGet() {
        return this.apiService.get(this.service, `${this.urlAuthV1}/login-admission/customer/auth/user-permissions`);
        // return this.apiService.get(this.service, `${this.urlAuthV1}/user-permissions`);
        // const url = this.configService.getApiUrl(this.service, `${this.urlAuthV1}/login-admission/customer/auth/permissions`);
        // return this.http.get<any>(url);
        //
        // return this.apiService.get(this.service, `${this.urlAuthV1}/login-admission/customer/auth/permissions`);
    }
    userRolesAndPermissionGet() {
        return this.apiService.get(this.service, `${this.urlAuthV1}/login-admission/customer/auth/user-roles-permissions`);
        // return this.apiService.get(this.service, `${this.urlAuthV1}/user-roles-permissions`);
    }
    permissionAll() {
        // return this.apiService.get(this.service, `${this.urlAuthV1}/login-admission/customer/auth/permissions`);
        return this.apiService.get(this.service, `${this.urlAuthV1}/permissions`);
    }
    rolePermissionGet(roleId) {
        return this.apiService.get(this.service, `${this.urlAuthV1}/roles/${roleId}/permissions`);
    }
    rolePermissionUpdate(roleId, data) {
        return this.apiService.patch(this.service, `${this.urlAuthV1}/roles/${roleId}/permissions`, data);
    }
    userRoleGet(userId) {
        return this.apiService.get(this.service, `${this.urlAuthV1}/users/${userId}/roles`);
    }
    userRoleUpdate(userId, data) {
        return this.apiService.patch(this.service, `${this.urlAuthV1}/users/${userId}/roles`, data);
    }
    userMaximumUsername() {
        return this.apiService.post(this.service, `${this.urlAuthV1}/users/username/maximum`);
    }
    roleList() {
        return this.apiService.get(this.service, `${this.urlAuthV1}/get-role-list`);
    }
    userList(roleId, schoolId) {
        return this.apiService.get(this.service, `${this.urlAuthV1}/get-user-list/${roleId}/${schoolId}`);
    }
    getUsersForLibrary(userId) {
        return this.apiService.get(this.service, `${this.urlAuthV1}/user-list-library?user_id=${userId}`);
    }
    getLibraryRoles() {
        return this.apiService.get(this.service, `${this.urlAuthV1}/role-list-library`);
    }
    // MANAGEMENT
    resetPassword(params) {
        return this.apiService.patch(this.service, `${this.urlAuthV1}/managements/reset-password`, params);
    }
    userLanguageSetting(params) {
        return this.apiService.post(this.service, `${this.urlAuthV1}/monolith/customer/user/settings`, params);
    }
    checkForceChangeDefaultPassword(body) {
        return this.apiService.post(this.service, `${this.urlAuthV1}/users/check-force-change-password`, body);
    }
    updateForceChangePassword(body) {
        return this.apiService.post(this.service, `${this.urlAuthV1}/users/update-password`, body);
    }
    getForceChangePasswordTranslations() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
            const lang = (yield this.getLanguage().toPromise()) || 'id';
            const translations = {
                en: {
                    title: 'Change Password',
                    description: (product) => `Your password on product <strong>${product}</strong> is still the same as the system template password. ` +
                        `Please change your password to continue.`,
                    newPassword: 'New Password (min. 7 characters)',
                    confirmPassword: 'Confirm New Password',
                    save: 'Save',
                    saving: 'Saving...',
                    allFieldsRequired: 'All fields are required',
                    minLength: 'New password must be at least 7 characters',
                    passwordMismatch: 'New password and confirmation do not match',
                    success: 'Success',
                    successText: 'Password changed successfully!',
                    stillSameTitle: 'Password Still The Same',
                    stillSameText: 'New password must not be the same as the template password. Please try again.',
                    failed: 'Failed',
                    failedDefault: 'Failed to change password. Please try again.',
                    errorTitle: 'Error',
                    errorText: 'A connection error occurred. Please try again.',
                },
                id: {
                    title: 'Ganti Password',
                    description: (product) => `Password Anda pada product <strong>${product}</strong> masih sama dengan password template dari system. ` +
                        `Silakan ganti password Anda untuk melanjutkan.`,
                    newPassword: 'Password Baru (min. 7 karakter)',
                    confirmPassword: 'Konfirmasi Password Baru',
                    save: 'Simpan',
                    saving: 'Menyimpan...',
                    allFieldsRequired: 'Semua field harus diisi',
                    minLength: 'Password baru minimal 7 karakter',
                    passwordMismatch: 'Password baru dan konfirmasi tidak cocok',
                    success: 'Berhasil',
                    successText: 'Password berhasil diubah!',
                    stillSameTitle: 'Password Masih Sama',
                    stillSameText: 'Password baru tidak boleh sama dengan password template. Silakan coba lagi.',
                    failed: 'Gagal',
                    failedDefault: 'Gagal mengubah password. Silakan coba lagi.',
                    errorTitle: 'Error',
                    errorText: 'Terjadi kesalahan koneksi. Silakan coba lagi.',
                },
            };
            return translations[lang] || translations['en'];
        });
    }
    handleForceChangeDefaultPassword() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
            const Swal = (yield Promise.resolve(/*! import() */).then(__webpack_require__.t.bind(__webpack_require__, /*! sweetalert2 */ 3420, 23))).default;
            try {
                const token = yield this.getToken().toPromise();
                if (_environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.local && this.isDummyLocalSession(token)) {
                    return;
                }
                const user = yield this.getUser().toPromise();
                if (!user) {
                    return;
                }
                const response = yield this.checkForceChangeDefaultPassword(user).toPromise();
                if ((response === null || response === void 0 ? void 0 : response.status) !== true) {
                    return;
                }
                const { force_change_default_password, current_password_same_as_default, product } = response.data;
                if (!force_change_default_password || !current_password_same_as_default) {
                    return;
                }
                const t = yield this.getForceChangePasswordTranslations();
                let passwordChanged = false;
                while (!passwordChanged) {
                    const result = yield Swal.fire({
                        title: t.title,
                        html: `<p style="margin-bottom: 16px; color: #555; font-size: 14px;">${t.description(product)}</p>` +
                            `<style>
              .swal-pw-wrapper { position: relative; display: flex; align-items: center; margin-bottom: 8px; }
              .swal-pw-wrapper:last-child { margin-bottom: 0; }
              .swal-pw-wrapper .swal2-input { margin: 0; padding-right: 40px; width: 100%; }
              .swal-pw-toggle {
                position: absolute; right: 10px; top: 50%; transform: translateY(-50%);
                background: none; border: none; cursor: pointer; padding: 4px;
                color: #888; display: flex; align-items: center; user-select: none;
              }
              .swal-pw-toggle:hover { color: #555; }
              .swal-pw-toggle svg { width: 20px; height: 20px; }
            </style>` +
                            `<div class="swal-pw-wrapper">` +
                            `<input id="swal-new-password" type="password" class="swal2-input" placeholder="${t.newPassword}">` +
                            `<button type="button" class="swal-pw-toggle" data-target="swal-new-password">` +
                            `<svg class="icon-eye" style="display:none" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">` +
                            `<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>` +
                            `</svg>` +
                            `<svg class="icon-eye-off" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">` +
                            `<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"></path>` +
                            `<path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"></path>` +
                            `<path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"></path>` +
                            `<line x1="1" y1="1" x2="23" y2="23"></line>` +
                            `</svg>` +
                            `</button>` +
                            `</div>` +
                            `<div class="swal-pw-wrapper">` +
                            `<input id="swal-confirm-password" type="password" class="swal2-input" placeholder="${t.confirmPassword}">` +
                            `<button type="button" class="swal-pw-toggle" data-target="swal-confirm-password">` +
                            `<svg class="icon-eye" style="display:none" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">` +
                            `<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>` +
                            `</svg>` +
                            `<svg class="icon-eye-off" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">` +
                            `<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"></path>` +
                            `<path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"></path>` +
                            `<path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"></path>` +
                            `<line x1="1" y1="1" x2="23" y2="23"></line>` +
                            `</svg>` +
                            `</button>` +
                            `</div>`,
                        didOpen: () => {
                            document.querySelectorAll('.swal-pw-toggle').forEach((btn) => {
                                const targetId = btn.getAttribute('data-target');
                                const input = document.getElementById(targetId);
                                const iconEye = btn.querySelector('.icon-eye');
                                const iconEyeOff = btn.querySelector('.icon-eye-off');
                                const showPw = () => {
                                    input.type = 'text';
                                    iconEye.style.display = 'block';
                                    iconEyeOff.style.display = 'none';
                                };
                                const hidePw = () => {
                                    input.type = 'password';
                                    iconEye.style.display = 'none';
                                    iconEyeOff.style.display = 'block';
                                };
                                btn.addEventListener('mousedown', showPw);
                                btn.addEventListener('mouseup', hidePw);
                                btn.addEventListener('mouseleave', hidePw);
                                btn.addEventListener('touchstart', showPw);
                                btn.addEventListener('touchend', hidePw);
                            });
                            document.querySelectorAll('.swal-pw-wrapper input').forEach((input) => {
                                input.addEventListener('keydown', (e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        const confirmBtn = document.querySelector('.swal2-confirm');
                                        if (confirmBtn) {
                                            confirmBtn.click();
                                        }
                                    }
                                });
                            });
                        },
                        confirmButtonText: t.save,
                        confirmButtonColor: '#3085d6',
                        allowOutsideClick: false,
                        allowEscapeKey: false,
                        showCancelButton: false,
                        focusConfirm: false,
                        preConfirm: () => {
                            const newPassword = document.getElementById('swal-new-password').value;
                            const confirmPassword = document.getElementById('swal-confirm-password').value;
                            if (!newPassword || !confirmPassword) {
                                Swal.showValidationMessage(t.allFieldsRequired);
                                return false;
                            }
                            if (newPassword.length < 7) {
                                Swal.showValidationMessage(t.minLength);
                                return false;
                            }
                            if (newPassword !== confirmPassword) {
                                Swal.showValidationMessage(t.passwordMismatch);
                                return false;
                            }
                            return {
                                old_password: null,
                                new_password: newPassword,
                                new_password_confirm: confirmPassword,
                                bypass_credential_check: true,
                            };
                        },
                    });
                    if (!result.isConfirmed || !result.value) {
                        continue;
                    }
                    try {
                        Swal.fire({
                            title: t.saving,
                            allowOutsideClick: false,
                            allowEscapeKey: false,
                            showConfirmButton: false,
                        });
                        Swal.showLoading();
                        const updateResponse = yield this.updateForceChangePassword(result.value).toPromise();
                        if ((updateResponse === null || updateResponse === void 0 ? void 0 : updateResponse.status) === true) {
                            const recheckUser = yield this.getUser().toPromise();
                            const recheckResponse = yield this.checkForceChangeDefaultPassword(recheckUser).toPromise();
                            if ((recheckResponse === null || recheckResponse === void 0 ? void 0 : recheckResponse.status) === true &&
                                recheckResponse.data.force_change_default_password === true &&
                                recheckResponse.data.current_password_same_as_default === false) {
                                passwordChanged = true;
                                yield Swal.fire({
                                    icon: 'success',
                                    title: t.success,
                                    text: t.successText,
                                    confirmButtonColor: '#3085d6',
                                });
                            }
                            else {
                                yield Swal.fire({
                                    icon: 'warning',
                                    title: t.stillSameTitle,
                                    text: t.stillSameText,
                                    confirmButtonColor: '#3085d6',
                                });
                            }
                        }
                        else {
                            const errorMsg = (updateResponse === null || updateResponse === void 0 ? void 0 : updateResponse.message) || t.failedDefault;
                            yield Swal.fire({
                                icon: 'error',
                                title: t.failed,
                                text: errorMsg,
                                confirmButtonColor: '#3085d6',
                            });
                        }
                    }
                    catch (err) {
                        yield Swal.fire({
                            icon: 'error',
                            title: t.errorTitle,
                            text: t.errorText,
                            confirmButtonColor: '#3085d6',
                        });
                    }
                }
            }
            catch (err) {
                console.error('Error checking force change password:', err);
            }
        });
    }
    // authless
    checkEmailExists(email) {
        const url = this.configService.getApiUrl(this.service, `${this.urlAuthV1}/register/check-email`);
        return this.http.get(url, {
            params: { email },
        });
    }
    generateEncryptedToken(params) {
        return this.apiService.post(this.service, `${this.urlAuthV1}/generate-encrypted-token`, params);
    }
}
AuthService.ɵfac = function AuthService_Factory(t) { return new (t || AuthService)(_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_8__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_16__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_16__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵinject"](_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService), _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵinject"](_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_4__.LocalStorageService), _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵinject"](_api_service__WEBPACK_IMPORTED_MODULE_5__.ApiService)); };
AuthService.ɵprov = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdefineInjectable"]({ token: AuthService, factory: AuthService.ɵfac, providedIn: 'root' });


/***/ }),

/***/ 1645:
/*!***************************************************!*\
  !*** ./src/app/@core/api/notification.service.ts ***!
  \***************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "NotificationService": function() { return /* binding */ NotificationService; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _api_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./api.service */ 66948);
/* harmony import */ var _utils_config_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/config.service */ 95698);
/* harmony import */ var _utils_local_storage_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../utils/local-storage.service */ 74216);




class NotificationService {
    constructor(apiService, configService, localStorageService) {
        this.apiService = apiService;
        this.configService = configService;
        this.localStorageService = localStorageService;
        this.service = 'notification-http';
        this.urlNotificationV1 = '/v1';
    }
    getTenantNotificationSetting(params = {}, real = false) {
        return this.apiService.get(this.service, `${this.urlNotificationV1}/tenant-notification-setting`, params, true, real);
    }
    updateUserSubscription(params = {}, real = false) {
        return this.apiService.post(this.service, `${this.urlNotificationV1}/user-subscription`, params, true, real);
    }
    getList(productId) {
        return this.apiService.get(this.service, `${this.urlNotificationV1}/get-user-notifications/${productId}`, {}, true, false);
    }
    markAsRead(productId, pk, sk) {
        return this.apiService.post(this.service, `${this.urlNotificationV1}/update-as-read/${productId}`, { pk, sk }, true, false);
    }
}
NotificationService.ɵfac = function NotificationService_Factory(t) { return new (t || NotificationService)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinject"](_api_service__WEBPACK_IMPORTED_MODULE_0__.ApiService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinject"](_utils_config_service__WEBPACK_IMPORTED_MODULE_1__.ConfigService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinject"](_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_2__.LocalStorageService)); };
NotificationService.ɵprov = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjectable"]({ token: NotificationService, factory: NotificationService.ɵfac, providedIn: 'root' });


/***/ }),

/***/ 36543:
/*!********************************************!*\
  !*** ./src/app/@core/api/token.service.ts ***!
  \********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TokenService": function() { return /* binding */ TokenService; }
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 65353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _utils_local_storage_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/local-storage.service */ 74216);



class TokenService {
    constructor(localStorageService) {
        this.localStorageService = localStorageService;
        this.tokenKey = 'auth.token';
    }
    getToken() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__awaiter)(this, void 0, void 0, function* () {
            const token = yield this.localStorageService.getItem(this.tokenKey)
                .toPromise()
                .catch(() => '');
            return token || '';
        });
    }
}
TokenService.ɵfac = function TokenService_Factory(t) { return new (t || TokenService)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_0__.LocalStorageService)); };
TokenService.ɵprov = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({ token: TokenService, factory: TokenService.ɵfac, providedIn: 'root' });


/***/ }),

/***/ 60035:
/*!*************************************************!*\
  !*** ./src/app/@core/api/web-socket.service.ts ***!
  \*************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "WebSocketService": function() { return /* binding */ WebSocketService; }
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 65353);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 6006);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _utils_config_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/config.service */ 95698);
/* harmony import */ var _auth_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./auth.service */ 20586);
/* harmony import */ var _token_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./token.service */ 36543);






class WebSocketService {
    constructor(appRef, configService, authService, tokenService) {
        this.appRef = appRef;
        this.configService = configService;
        this.authService = authService;
        this.tokenService = tokenService;
        this.errorSubject = new rxjs__WEBPACK_IMPORTED_MODULE_3__.Subject();
        this.openSubject = new rxjs__WEBPACK_IMPORTED_MODULE_3__.Subject();
        this.closeSubject = new rxjs__WEBPACK_IMPORTED_MODULE_3__.Subject();
        this.messageSubject = new rxjs__WEBPACK_IMPORTED_MODULE_3__.Subject();
        this.onError = this.errorSubject;
        this.onClose = this.closeSubject;
        this.onMessage = this.messageSubject;
        this.onOpen = this.openSubject;
        // const appIsStable$ = this.appRef.isStable.pipe(first(isStable => isStable === true));
        //
        // appIsStable$.subscribe(async () => {
        //   setInterval(async () => {
        //     await this.connect();
        //   }, 5000);
        // });
    }
    connect() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__awaiter)(this, void 0, void 0, function* () {
            try {
                if (this.ws && this.readyState() !== WebSocket.CLOSED) {
                    return Promise.resolve();
                }
                const token = yield this.tokenService.getToken();
                const wsUrl = this.configService.getConfig('web_socket.url') + '?app=admission&token=' + token;
                // Handle invalid URL scenario
                if (!wsUrl.startsWith('ws://') && !wsUrl.startsWith('wss://')) {
                    console.error('Invalid WebSocket URL');
                    return Promise.reject('Invalid WebSocket URL');
                }
                this.ws = new WebSocket(wsUrl);
                this.ws.onerror = e => {
                    this.configService.setUserStatus('offline');
                    this.errorSubject.next(e);
                };
                this.ws.onclose = e => {
                    this.configService.setUserStatus('offline');
                    this.closeSubject.next(e);
                };
                this.ws.onmessage = e => {
                    const data = JSON.parse(e.data);
                    this.messageSubject.next(data);
                };
                this.ws.onopen = e => {
                    if (this.configService.getCurrentStatus() !== 'online') {
                        this.configService.setUserStatus('online');
                    }
                    this.openSubject.next(e);
                };
                setTimeout(() => {
                    // Test manual status online
                    this.configService.setUserStatus('online');
                }, 3000);
                return new Promise((resolve, reject) => {
                    const timeout = setTimeout(() => {
                        reject('Connection timeout');
                        this.close();
                    }, 5000); // Timeout after 5 seconds
                    this.ws.onopen = e => {
                        clearTimeout(timeout);
                        this.openSubject.next(e);
                        resolve();
                    };
                    this.ws.onerror = e => {
                        clearTimeout(timeout);
                        reject(e);
                    };
                });
            }
            catch (error) {
                console.error('WebSocket connection error:', error);
                this.configService.setUserStatus('offline');
                return Promise.reject(error);
            }
        });
    }
    readyState() {
        var _a;
        return ((_a = this.ws) === null || _a === void 0 ? void 0 : _a.readyState) || WebSocket.CLOSED;
    }
    send(msg) {
        if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
            console.warn('WebSocket not ready, message not sent');
            return;
        }
        try {
            this.ws.send(JSON.stringify(msg));
        }
        catch (error) {
            console.error('Error sending WebSocket message:', error);
        }
    }
    close() {
        if (!this.ws) {
            return;
        }
        this.ws.close();
    }
}
WebSocketService.ɵfac = function WebSocketService_Factory(t) { return new (t || WebSocketService)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_angular_core__WEBPACK_IMPORTED_MODULE_5__.ApplicationRef), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_auth_service__WEBPACK_IMPORTED_MODULE_1__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_token_service__WEBPACK_IMPORTED_MODULE_2__.TokenService)); };
WebSocketService.ɵprov = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjectable"]({ token: WebSocketService, factory: WebSocketService.ɵfac, providedIn: 'root' });


/***/ }),

/***/ 25794:
/*!***************************************************************!*\
  !*** ./src/app/@core/components/updater/updater.component.ts ***!
  \***************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "NewVersionCheckerComponent": function() { return /* binding */ NewVersionCheckerComponent; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _utils_updater_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../utils/updater.service */ 84055);


class NewVersionCheckerComponent {
    constructor(newVersionCheckerService) {
        this.newVersionCheckerService = newVersionCheckerService;
    }
    ngOnInit() {
        this.newVersionCheckerService.checkForUpdate();
    }
    applyUpdate() {
        this.newVersionCheckerService.applyUpdate();
    }
}
NewVersionCheckerComponent.ɵfac = function NewVersionCheckerComponent_Factory(t) { return new (t || NewVersionCheckerComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_utils_updater_service__WEBPACK_IMPORTED_MODULE_0__.NewVersionCheckerService)); };
NewVersionCheckerComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({ type: NewVersionCheckerComponent, selectors: [["skr-app-updater"]], inputs: { containerClasses: "containerClasses" }, decls: 0, vars: 0, template: function NewVersionCheckerComponent_Template(rf, ctx) { }, styles: ["::ng-deep .ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n\n::ng-deep .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"], encapsulation: 2 });


/***/ }),

/***/ 82127:
/*!**************************************!*\
  !*** ./src/app/@core/core.module.ts ***!
  \**************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "NB_CORE_PROVIDERS": function() { return /* binding */ NB_CORE_PROVIDERS; },
/* harmony export */   "CoreModule": function() { return /* binding */ CoreModule; }
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _module_import_guard__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./module-import-guard */ 56955);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./utils */ 28801);
/* harmony import */ var _mock_mock_data_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./mock/mock-data.module */ 39313);
/* harmony import */ var _utils_file_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./utils/file.service */ 95779);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 42741);






const socialLinks = [
    {
        url: 'https://github.com/akveo/nebular',
        target: '_blank',
        icon: 'github',
    },
    {
        url: 'https://www.facebook.com/akveo/',
        target: '_blank',
        icon: 'facebook',
    },
    {
        url: 'https://twitter.com/akveo_inc',
        target: '_blank',
        icon: 'twitter',
    },
];
// const DATA_SERVICES = [
//   {provide: UserData, useClass: UserService},
//   {provide: RoleData, useClass: AuthService},
// ];
const NB_CORE_PROVIDERS = [
    ..._mock_mock_data_module__WEBPACK_IMPORTED_MODULE_2__.MockDataModule.forRoot().providers,
    _utils__WEBPACK_IMPORTED_MODULE_1__.AnalyticsService,
    _utils__WEBPACK_IMPORTED_MODULE_1__.SeoService,
];
class CoreModule {
    constructor(parentModule) {
        (0,_module_import_guard__WEBPACK_IMPORTED_MODULE_0__.throwIfAlreadyLoaded)(parentModule, 'CoreModule');
    }
    static forRoot() {
        return {
            ngModule: CoreModule,
            providers: [
                ...NB_CORE_PROVIDERS,
            ],
        };
    }
}
CoreModule.ɵfac = function CoreModule_Factory(t) { return new (t || CoreModule)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](CoreModule, 12)); };
CoreModule.ɵmod = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineNgModule"]({ type: CoreModule });
CoreModule.ɵinj = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineInjector"]({ providers: [
        _utils_file_service__WEBPACK_IMPORTED_MODULE_3__.FileService,
    ], imports: [[
            _angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule,
        ]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵsetNgModuleScope"](CoreModule, { imports: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule] }); })();


/***/ }),

/***/ 93605:
/*!************************************!*\
  !*** ./src/app/@core/data/code.ts ***!
  \************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "code": function() { return /* binding */ code; }
/* harmony export */ });
const code = {
    error: {
        error: 'error',
        internal_server_error: 'internal_server_error',
        file_upload_error: 'file_upload_error',
        data_not_found: 'main.data_not_found',
        data_duplicate: 'main.data_duplicate',
    },
    success: {
        success: 'success',
        profile_updated: 'profile_updated',
        password_changed: 'password_changed',
        file_upload_succeed: 'file_upload_succeed',
        data_updated: 'data_updated',
        data_saved: 'data_saved',
        data_deleted: 'data_deleted',
        digital_signature_deleted: 'digital_signature_deleted',
    },
    info: {
        running_in_background: 'running_in_background',
    },
    warning: {
        warning: 'warning',
    },
};


/***/ }),

/***/ 19414:
/*!*******************************************!*\
  !*** ./src/app/@core/data/permissions.ts ***!
  \*******************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PERMISSION_ACADEMIC_CALENDAR_ADD": function() { return /* binding */ PERMISSION_ACADEMIC_CALENDAR_ADD; },
/* harmony export */   "PERMISSION_ACADEMIC_CALENDAR_ANGKATAN": function() { return /* binding */ PERMISSION_ACADEMIC_CALENDAR_ANGKATAN; },
/* harmony export */   "PERMISSION_ACADEMIC_CALENDAR_EDIT": function() { return /* binding */ PERMISSION_ACADEMIC_CALENDAR_EDIT; },
/* harmony export */   "PERMISSION_ACADEMIC_CALENDAR_REMOVE": function() { return /* binding */ PERMISSION_ACADEMIC_CALENDAR_REMOVE; },
/* harmony export */   "PERMISSION_ACADEMIC_CALENDAR_VIEW": function() { return /* binding */ PERMISSION_ACADEMIC_CALENDAR_VIEW; },
/* harmony export */   "PERMISSION_ACCOUNT_CHANGE_EMAIL": function() { return /* binding */ PERMISSION_ACCOUNT_CHANGE_EMAIL; },
/* harmony export */   "PERMISSION_ACCOUNT_CHANGE_PASSWORD": function() { return /* binding */ PERMISSION_ACCOUNT_CHANGE_PASSWORD; },
/* harmony export */   "PERMISSION_ACCOUNT_CHANGE_USERNAME": function() { return /* binding */ PERMISSION_ACCOUNT_CHANGE_USERNAME; },
/* harmony export */   "PERMISSION_ACCOUNT_VIEW": function() { return /* binding */ PERMISSION_ACCOUNT_VIEW; },
/* harmony export */   "PERMISSION_ADD_REPORT_CARD_GENERAL_SETTINGS": function() { return /* binding */ PERMISSION_ADD_REPORT_CARD_GENERAL_SETTINGS; },
/* harmony export */   "PERMISSION_ADD_REPORT_CARD_PARENT_SETTINGS": function() { return /* binding */ PERMISSION_ADD_REPORT_CARD_PARENT_SETTINGS; },
/* harmony export */   "PERMISSION_ADMISSION_ADMIN_REGISTRATION": function() { return /* binding */ PERMISSION_ADMISSION_ADMIN_REGISTRATION; },
/* harmony export */   "PERMISSION_ADMISSION_AGREEMENT_ADD": function() { return /* binding */ PERMISSION_ADMISSION_AGREEMENT_ADD; },
/* harmony export */   "PERMISSION_ADMISSION_AGREEMENT_EDIT": function() { return /* binding */ PERMISSION_ADMISSION_AGREEMENT_EDIT; },
/* harmony export */   "PERMISSION_ADMISSION_AGREEMENT_REMOVE": function() { return /* binding */ PERMISSION_ADMISSION_AGREEMENT_REMOVE; },
/* harmony export */   "PERMISSION_ADMISSION_AGREEMENT_VIEW": function() { return /* binding */ PERMISSION_ADMISSION_AGREEMENT_VIEW; },
/* harmony export */   "PERMISSION_ADMISSION_BATCH_ADD": function() { return /* binding */ PERMISSION_ADMISSION_BATCH_ADD; },
/* harmony export */   "PERMISSION_ADMISSION_BATCH_EDIT": function() { return /* binding */ PERMISSION_ADMISSION_BATCH_EDIT; },
/* harmony export */   "PERMISSION_ADMISSION_BATCH_REMOVE": function() { return /* binding */ PERMISSION_ADMISSION_BATCH_REMOVE; },
/* harmony export */   "PERMISSION_ADMISSION_BATCH_VIEW": function() { return /* binding */ PERMISSION_ADMISSION_BATCH_VIEW; },
/* harmony export */   "PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_VIEW": function() { return /* binding */ PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_VIEW; },
/* harmony export */   "PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_ADD": function() { return /* binding */ PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_ADD; },
/* harmony export */   "PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_EDIT": function() { return /* binding */ PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_EDIT; },
/* harmony export */   "PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_REMOVE": function() { return /* binding */ PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_REMOVE; },
/* harmony export */   "PERMISSION_ADMISSION_GENERATE_NIS": function() { return /* binding */ PERMISSION_ADMISSION_GENERATE_NIS; },
/* harmony export */   "PERMISSION_ADMISSION_CANDIDATE_VIEW": function() { return /* binding */ PERMISSION_ADMISSION_CANDIDATE_VIEW; },
/* harmony export */   "PERMISSION_ADMISSION_CANDIDATE_EXPORT": function() { return /* binding */ PERMISSION_ADMISSION_CANDIDATE_EXPORT; },
/* harmony export */   "PERMISSION_ADMISSION_CANDIDATE_UPLOAD_EXTERNAL": function() { return /* binding */ PERMISSION_ADMISSION_CANDIDATE_UPLOAD_EXTERNAL; },
/* harmony export */   "PERMISSION_ADMISSION_CANDIDATE_GENERATE_NIS": function() { return /* binding */ PERMISSION_ADMISSION_CANDIDATE_GENERATE_NIS; },
/* harmony export */   "PERMISSION_ADMISSION_CANDIDATE_DELETE": function() { return /* binding */ PERMISSION_ADMISSION_CANDIDATE_DELETE; },
/* harmony export */   "PERMISSION_ADMISSION_CANDIDATE_RESTORE": function() { return /* binding */ PERMISSION_ADMISSION_CANDIDATE_RESTORE; },
/* harmony export */   "PERMISSION_ADMISSION_CANDIDATE_CANCEL": function() { return /* binding */ PERMISSION_ADMISSION_CANDIDATE_CANCEL; },
/* harmony export */   "PERMISSION_ADMISSION_PARENT_REGISTRATION": function() { return /* binding */ PERMISSION_ADMISSION_PARENT_REGISTRATION; },
/* harmony export */   "PERMISSION_ADMISSION_PROFILE_EDIT": function() { return /* binding */ PERMISSION_ADMISSION_PROFILE_EDIT; },
/* harmony export */   "PERMISSION_ADMISSION_PROFILE_VIEW": function() { return /* binding */ PERMISSION_ADMISSION_PROFILE_VIEW; },
/* harmony export */   "PERMISSION_ADMISSION_INFORMATION": function() { return /* binding */ PERMISSION_ADMISSION_INFORMATION; },
/* harmony export */   "PERMISSION_ADMISSION_INTERNAL": function() { return /* binding */ PERMISSION_ADMISSION_INTERNAL; },
/* harmony export */   "PERMISSION_ADMISSION_REPORT_VIEW": function() { return /* binding */ PERMISSION_ADMISSION_REPORT_VIEW; },
/* harmony export */   "PERMISSION_ADMISSION_TEST_ATTENDANCE_VIEW": function() { return /* binding */ PERMISSION_ADMISSION_TEST_ATTENDANCE_VIEW; },
/* harmony export */   "PERMISSION_ADMISSION_TEST_ATTENDANCE_SCAN": function() { return /* binding */ PERMISSION_ADMISSION_TEST_ATTENDANCE_SCAN; },
/* harmony export */   "PERMISSION_ADMISSION_TEST_ATTENDANCE_SAVE": function() { return /* binding */ PERMISSION_ADMISSION_TEST_ATTENDANCE_SAVE; },
/* harmony export */   "PERMISSION_ADMISSION_TEST_CRITERIA_ADD": function() { return /* binding */ PERMISSION_ADMISSION_TEST_CRITERIA_ADD; },
/* harmony export */   "PERMISSION_ADMISSION_TEST_CRITERIA_ADD_EXISTING": function() { return /* binding */ PERMISSION_ADMISSION_TEST_CRITERIA_ADD_EXISTING; },
/* harmony export */   "PERMISSION_ADMISSION_TEST_CRITERIA_EDIT": function() { return /* binding */ PERMISSION_ADMISSION_TEST_CRITERIA_EDIT; },
/* harmony export */   "PERMISSION_ADMISSION_TEST_CRITERIA_REMOVE": function() { return /* binding */ PERMISSION_ADMISSION_TEST_CRITERIA_REMOVE; },
/* harmony export */   "PERMISSION_ADMISSION_TEST_CRITERIA_VIEW": function() { return /* binding */ PERMISSION_ADMISSION_TEST_CRITERIA_VIEW; },
/* harmony export */   "PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_ADD": function() { return /* binding */ PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_ADD; },
/* harmony export */   "PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_EDIT": function() { return /* binding */ PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_EDIT; },
/* harmony export */   "PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_EXPORT_EXCEL": function() { return /* binding */ PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_EXPORT_EXCEL; },
/* harmony export */   "PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_REMOVE": function() { return /* binding */ PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_REMOVE; },
/* harmony export */   "PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_SEND_EMAIL": function() { return /* binding */ PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_SEND_EMAIL; },
/* harmony export */   "PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_VIEW": function() { return /* binding */ PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_VIEW; },
/* harmony export */   "PERMISSION_ADMISSION_UPLOAD_TEST_SCORE_ADD": function() { return /* binding */ PERMISSION_ADMISSION_UPLOAD_TEST_SCORE_ADD; },
/* harmony export */   "PERMISSION_ADMISSION_UPLOAD_TEST_SCORE_VIEW": function() { return /* binding */ PERMISSION_ADMISSION_UPLOAD_TEST_SCORE_VIEW; },
/* harmony export */   "PERMISSION_ADMISSION_FEE_TRANSACTION_VIEW": function() { return /* binding */ PERMISSION_ADMISSION_FEE_TRANSACTION_VIEW; },
/* harmony export */   "PERMISSION_ADMISSION_FEE_TRANSACTION_EDIT": function() { return /* binding */ PERMISSION_ADMISSION_FEE_TRANSACTION_EDIT; },
/* harmony export */   "PERMISSION_ADMISSION_FEE_TRANSACTION_DELETE": function() { return /* binding */ PERMISSION_ADMISSION_FEE_TRANSACTION_DELETE; },
/* harmony export */   "PERMISSION_ADMISSION_FEE_TRANSACTION_NUMBER_VIEW": function() { return /* binding */ PERMISSION_ADMISSION_FEE_TRANSACTION_NUMBER_VIEW; },
/* harmony export */   "PERMISSION_ADMISSION_FEE_TRANSACTION_CREATE_INSTALLMENT": function() { return /* binding */ PERMISSION_ADMISSION_FEE_TRANSACTION_CREATE_INSTALLMENT; },
/* harmony export */   "PERMISSION_ADMISSION_BANK_ACCOUNT_VIEW": function() { return /* binding */ PERMISSION_ADMISSION_BANK_ACCOUNT_VIEW; },
/* harmony export */   "PERMISSION_ADMISSION_BANK_ACCOUNT_ADD": function() { return /* binding */ PERMISSION_ADMISSION_BANK_ACCOUNT_ADD; },
/* harmony export */   "PERMISSION_ADMISSION_BANK_ACCOUNT_EDIT": function() { return /* binding */ PERMISSION_ADMISSION_BANK_ACCOUNT_EDIT; },
/* harmony export */   "PERMISSION_ADMISSION_BANK_ACCOUNT_DELETE": function() { return /* binding */ PERMISSION_ADMISSION_BANK_ACCOUNT_DELETE; },
/* harmony export */   "PERMISSION_ADMISSION_REGISTER_PPDB_VIEW": function() { return /* binding */ PERMISSION_ADMISSION_REGISTER_PPDB_VIEW; },
/* harmony export */   "PERMISSION_ADMISSION_CANDIDATE_REPORT_VIEW": function() { return /* binding */ PERMISSION_ADMISSION_CANDIDATE_REPORT_VIEW; },
/* harmony export */   "PERMISSION_ADMISSION_REGISTRATION": function() { return /* binding */ PERMISSION_ADMISSION_REGISTRATION; },
/* harmony export */   "PERMISSION_ADMISSION_REGISTRATION_SIBLING": function() { return /* binding */ PERMISSION_ADMISSION_REGISTRATION_SIBLING; },
/* harmony export */   "PERMISSION_ANNOUNCEMENT_ADD": function() { return /* binding */ PERMISSION_ANNOUNCEMENT_ADD; },
/* harmony export */   "PERMISSION_ANNOUNCEMENT_DELETE": function() { return /* binding */ PERMISSION_ANNOUNCEMENT_DELETE; },
/* harmony export */   "PERMISSION_ANNOUNCEMENT_EDIT": function() { return /* binding */ PERMISSION_ANNOUNCEMENT_EDIT; },
/* harmony export */   "PERMISSION_ANNOUNCEMENT_VIEW": function() { return /* binding */ PERMISSION_ANNOUNCEMENT_VIEW; },
/* harmony export */   "PERMISSION_APPOINTMENT_ADD": function() { return /* binding */ PERMISSION_APPOINTMENT_ADD; },
/* harmony export */   "PERMISSION_APPOINTMENT_BOOKING_VIEW": function() { return /* binding */ PERMISSION_APPOINTMENT_BOOKING_VIEW; },
/* harmony export */   "PERMISSION_APPOINTMENT_DELETE": function() { return /* binding */ PERMISSION_APPOINTMENT_DELETE; },
/* harmony export */   "PERMISSION_APPOINTMENT_EDIT": function() { return /* binding */ PERMISSION_APPOINTMENT_EDIT; },
/* harmony export */   "PERMISSION_APPOINTMENT_TEACHER_VIEW": function() { return /* binding */ PERMISSION_APPOINTMENT_TEACHER_VIEW; },
/* harmony export */   "PERMISSION_APPOINTMENT_VIEW": function() { return /* binding */ PERMISSION_APPOINTMENT_VIEW; },
/* harmony export */   "PERMISSION_APPROVER_SETUP_ADD": function() { return /* binding */ PERMISSION_APPROVER_SETUP_ADD; },
/* harmony export */   "PERMISSION_APPROVER_SETUP_DELETE": function() { return /* binding */ PERMISSION_APPROVER_SETUP_DELETE; },
/* harmony export */   "PERMISSION_APPROVER_SETUP_EDIT": function() { return /* binding */ PERMISSION_APPROVER_SETUP_EDIT; },
/* harmony export */   "PERMISSION_APPROVER_SETUP_VIEW": function() { return /* binding */ PERMISSION_APPROVER_SETUP_VIEW; },
/* harmony export */   "PERMISSION_ASSET_MANAGEMENT_ASSET_TRANSACTION_VIEW": function() { return /* binding */ PERMISSION_ASSET_MANAGEMENT_ASSET_TRANSACTION_VIEW; },
/* harmony export */   "PERMISSION_ASSET_MANAGEMENT_INVENTORY_TRANSACTION_VIEW": function() { return /* binding */ PERMISSION_ASSET_MANAGEMENT_INVENTORY_TRANSACTION_VIEW; },
/* harmony export */   "PERMISSION_ASSET_MANAGEMENT_MASTER_ASSET_VIEW": function() { return /* binding */ PERMISSION_ASSET_MANAGEMENT_MASTER_ASSET_VIEW; },
/* harmony export */   "PERMISSION_ASSET_MANAGEMENT_MASTER_INVENTORY_VIEW": function() { return /* binding */ PERMISSION_ASSET_MANAGEMENT_MASTER_INVENTORY_VIEW; },
/* harmony export */   "PERMISSION_ASSET_MANAGEMENT_VIEW": function() { return /* binding */ PERMISSION_ASSET_MANAGEMENT_VIEW; },
/* harmony export */   "PERMISSION_ATTENDANCE_DAILY_BY_ADMIN_VIEW": function() { return /* binding */ PERMISSION_ATTENDANCE_DAILY_BY_ADMIN_VIEW; },
/* harmony export */   "PERMISSION_ATTENDANCE_DAILY_INPUT": function() { return /* binding */ PERMISSION_ATTENDANCE_DAILY_INPUT; },
/* harmony export */   "PERMISSION_ATTENDANCE_DAILY_VIEW": function() { return /* binding */ PERMISSION_ATTENDANCE_DAILY_VIEW; },
/* harmony export */   "PERMISSION_ATTENDANCE_DISABLE_DATE": function() { return /* binding */ PERMISSION_ATTENDANCE_DISABLE_DATE; },
/* harmony export */   "PERMISSION_ATTENDANCE_GENERATE_PRESENT_DAILY": function() { return /* binding */ PERMISSION_ATTENDANCE_GENERATE_PRESENT_DAILY; },
/* harmony export */   "PERMISSION_ATTENDANCE_GENERATE_PRESENT_MONTHLY": function() { return /* binding */ PERMISSION_ATTENDANCE_GENERATE_PRESENT_MONTHLY; },
/* harmony export */   "PERMISSION_ATTENDANCE_HOME_LEARNING": function() { return /* binding */ PERMISSION_ATTENDANCE_HOME_LEARNING; },
/* harmony export */   "PERMISSION_ATTENDANCE_HOME_LEARNING_GENERATE_DAILY": function() { return /* binding */ PERMISSION_ATTENDANCE_HOME_LEARNING_GENERATE_DAILY; },
/* harmony export */   "PERMISSION_ATTENDANCE_HOME_LEARNING_GENERATE_MONTHLY": function() { return /* binding */ PERMISSION_ATTENDANCE_HOME_LEARNING_GENERATE_MONTHLY; },
/* harmony export */   "PERMISSION_ATTENDANCE_SESSION_INPUT": function() { return /* binding */ PERMISSION_ATTENDANCE_SESSION_INPUT; },
/* harmony export */   "PERMISSION_ATTENDANCE_SESSION_STUDENT_ABSENT": function() { return /* binding */ PERMISSION_ATTENDANCE_SESSION_STUDENT_ABSENT; },
/* harmony export */   "PERMISSION_ATTENDANCE_SESSION_TEACHER_NOT_INPUT": function() { return /* binding */ PERMISSION_ATTENDANCE_SESSION_TEACHER_NOT_INPUT; },
/* harmony export */   "PERMISSION_STUDENT_ATTENDANCE_SESSION_CLASS_OPTIONS": function() { return /* binding */ PERMISSION_STUDENT_ATTENDANCE_SESSION_CLASS_OPTIONS; },
/* harmony export */   "PERMISSION_ATTENDANCE_TEACHER_HOME_LEARNING": function() { return /* binding */ PERMISSION_ATTENDANCE_TEACHER_HOME_LEARNING; },
/* harmony export */   "PERMISSION_AUDIT_VIEW": function() { return /* binding */ PERMISSION_AUDIT_VIEW; },
/* harmony export */   "PERMISSION_BOOK_ORDER_ADD": function() { return /* binding */ PERMISSION_BOOK_ORDER_ADD; },
/* harmony export */   "PERMISSION_BOOK_ORDER_ADMIN_VIEW": function() { return /* binding */ PERMISSION_BOOK_ORDER_ADMIN_VIEW; },
/* harmony export */   "PERMISSION_BOOK_ORDER_DELETE": function() { return /* binding */ PERMISSION_BOOK_ORDER_DELETE; },
/* harmony export */   "PERMISSION_BOOK_ORDER_EDIT": function() { return /* binding */ PERMISSION_BOOK_ORDER_EDIT; },
/* harmony export */   "PERMISSION_BOOK_ORDER_VIEW": function() { return /* binding */ PERMISSION_BOOK_ORDER_VIEW; },
/* harmony export */   "PERMISSION_CHANGE_USER": function() { return /* binding */ PERMISSION_CHANGE_USER; },
/* harmony export */   "PERMISSION_CLASS_ALLOCATION_ADD": function() { return /* binding */ PERMISSION_CLASS_ALLOCATION_ADD; },
/* harmony export */   "PERMISSION_CLASS_ALLOCATION_DELETE": function() { return /* binding */ PERMISSION_CLASS_ALLOCATION_DELETE; },
/* harmony export */   "PERMISSION_CLASS_ALLOCATION_EDIT": function() { return /* binding */ PERMISSION_CLASS_ALLOCATION_EDIT; },
/* harmony export */   "PERMISSION_CLASS_ALLOCATION_MIGRATE": function() { return /* binding */ PERMISSION_CLASS_ALLOCATION_MIGRATE; },
/* harmony export */   "PERMISSION_CLASS_ALLOCATION_VIEW": function() { return /* binding */ PERMISSION_CLASS_ALLOCATION_VIEW; },
/* harmony export */   "PERMISSION_COMPETENCIES_ADD": function() { return /* binding */ PERMISSION_COMPETENCIES_ADD; },
/* harmony export */   "PERMISSION_COMPETENCIES_CLONE_COMPONENT": function() { return /* binding */ PERMISSION_COMPETENCIES_CLONE_COMPONENT; },
/* harmony export */   "PERMISSION_COMPETENCIES_CLONE_INDICATOR": function() { return /* binding */ PERMISSION_COMPETENCIES_CLONE_INDICATOR; },
/* harmony export */   "PERMISSION_COMPETENCIES_CLONE_SUBCOMPONENT": function() { return /* binding */ PERMISSION_COMPETENCIES_CLONE_SUBCOMPONENT; },
/* harmony export */   "PERMISSION_COMPETENCIES_CLONE_SUBINDICATOR": function() { return /* binding */ PERMISSION_COMPETENCIES_CLONE_SUBINDICATOR; },
/* harmony export */   "PERMISSION_COMPETENCIES_DELETE": function() { return /* binding */ PERMISSION_COMPETENCIES_DELETE; },
/* harmony export */   "PERMISSION_COMPETENCIES_EDIT": function() { return /* binding */ PERMISSION_COMPETENCIES_EDIT; },
/* harmony export */   "PERMISSION_COMPETENCIES_VIEW": function() { return /* binding */ PERMISSION_COMPETENCIES_VIEW; },
/* harmony export */   "PERMISSION_CRITERIA_SETUP_ADD": function() { return /* binding */ PERMISSION_CRITERIA_SETUP_ADD; },
/* harmony export */   "PERMISSION_CRITERIA_SETUP_DELETE": function() { return /* binding */ PERMISSION_CRITERIA_SETUP_DELETE; },
/* harmony export */   "PERMISSION_CRITERIA_SETUP_EDIT": function() { return /* binding */ PERMISSION_CRITERIA_SETUP_EDIT; },
/* harmony export */   "PERMISSION_CRITERIA_SETUP_VIEW": function() { return /* binding */ PERMISSION_CRITERIA_SETUP_VIEW; },
/* harmony export */   "PERMISSION_DASHBOARD_PRINCIPAL_ATTENDANCE": function() { return /* binding */ PERMISSION_DASHBOARD_PRINCIPAL_ATTENDANCE; },
/* harmony export */   "PERMISSION_DASHBOARD_PRINCIPAL_SCORE": function() { return /* binding */ PERMISSION_DASHBOARD_PRINCIPAL_SCORE; },
/* harmony export */   "PERMISSION_DASHBOARD_STUDENT_ATTENDANCE": function() { return /* binding */ PERMISSION_DASHBOARD_STUDENT_ATTENDANCE; },
/* harmony export */   "PERMISSION_DASHBOARD_STUDENT_EXCUL_ATTENDANCE": function() { return /* binding */ PERMISSION_DASHBOARD_STUDENT_EXCUL_ATTENDANCE; },
/* harmony export */   "PERMISSION_DASHBOARD_STUDENT_GALLERY": function() { return /* binding */ PERMISSION_DASHBOARD_STUDENT_GALLERY; },
/* harmony export */   "PERMISSION_DASHBOARD_STUDENT_LRC": function() { return /* binding */ PERMISSION_DASHBOARD_STUDENT_LRC; },
/* harmony export */   "PERMISSION_DASHBOARD_STUDENT_PROFILE": function() { return /* binding */ PERMISSION_DASHBOARD_STUDENT_PROFILE; },
/* harmony export */   "PERMISSION_DASHBOARD_STUDENT_PTC": function() { return /* binding */ PERMISSION_DASHBOARD_STUDENT_PTC; },
/* harmony export */   "PERMISSION_DASHBOARD_STUDENT_SCHEDULE": function() { return /* binding */ PERMISSION_DASHBOARD_STUDENT_SCHEDULE; },
/* harmony export */   "PERMISSION_DASHBOARD_STUDENT_SCHOOL_FEE": function() { return /* binding */ PERMISSION_DASHBOARD_STUDENT_SCHOOL_FEE; },
/* harmony export */   "PERMISSION_DASHBOARD_STUDENT_SCHOOL_INFO": function() { return /* binding */ PERMISSION_DASHBOARD_STUDENT_SCHOOL_INFO; },
/* harmony export */   "PERMISSION_DASHBOARD_STUDENT_SCORE": function() { return /* binding */ PERMISSION_DASHBOARD_STUDENT_SCORE; },
/* harmony export */   "PERMISSION_DASHBOARD_TEACHER_ACADEMIC_YEAR": function() { return /* binding */ PERMISSION_DASHBOARD_TEACHER_ACADEMIC_YEAR; },
/* harmony export */   "PERMISSION_DASHBOARD_TEACHER_CLASS": function() { return /* binding */ PERMISSION_DASHBOARD_TEACHER_CLASS; },
/* harmony export */   "PERMISSION_DASHBOARD_TEACHER_GALLERY": function() { return /* binding */ PERMISSION_DASHBOARD_TEACHER_GALLERY; },
/* harmony export */   "PERMISSION_DASHBOARD_TEACHER_HOMEROOM_ATTENDANCE": function() { return /* binding */ PERMISSION_DASHBOARD_TEACHER_HOMEROOM_ATTENDANCE; },
/* harmony export */   "PERMISSION_DASHBOARD_TEACHER_HOMEROOM_SCORE": function() { return /* binding */ PERMISSION_DASHBOARD_TEACHER_HOMEROOM_SCORE; },
/* harmony export */   "PERMISSION_DASHBOARD_TEACHER_PROFILE": function() { return /* binding */ PERMISSION_DASHBOARD_TEACHER_PROFILE; },
/* harmony export */   "PERMISSION_DASHBOARD_TEACHER_SCHEDULE": function() { return /* binding */ PERMISSION_DASHBOARD_TEACHER_SCHEDULE; },
/* harmony export */   "PERMISSION_DASHBOARD_TEACHER_SCHOOL_INFO": function() { return /* binding */ PERMISSION_DASHBOARD_TEACHER_SCHOOL_INFO; },
/* harmony export */   "PERMISSION_DASHBOARD_TEACHER_SCORE": function() { return /* binding */ PERMISSION_DASHBOARD_TEACHER_SCORE; },
/* harmony export */   "PERMISSION_DASHBOARD_TEACHER_SUBJECT": function() { return /* binding */ PERMISSION_DASHBOARD_TEACHER_SUBJECT; },
/* harmony export */   "PERMISSION_DASHBOARD_WIDGET_PREDICTION_STUDENT_SCORE": function() { return /* binding */ PERMISSION_DASHBOARD_WIDGET_PREDICTION_STUDENT_SCORE; },
/* harmony export */   "PERMISSION_DASHBOARD_WIDGET_PROFILE_STUDENT": function() { return /* binding */ PERMISSION_DASHBOARD_WIDGET_PROFILE_STUDENT; },
/* harmony export */   "PERMISSION_DASHBOARD_WIDGET_PROFILE_TEACHER": function() { return /* binding */ PERMISSION_DASHBOARD_WIDGET_PROFILE_TEACHER; },
/* harmony export */   "PERMISSION_DASHBOARD_WIDGET_SCHOOL_INFO": function() { return /* binding */ PERMISSION_DASHBOARD_WIDGET_SCHOOL_INFO; },
/* harmony export */   "PERMISSION_DASHBOARD_WIDGET_STUDENT_ATTENDANCE_COMPARISON_HOMEROOM_TEACHER": function() { return /* binding */ PERMISSION_DASHBOARD_WIDGET_STUDENT_ATTENDANCE_COMPARISON_HOMEROOM_TEACHER; },
/* harmony export */   "PERMISSION_DASHBOARD_WIDGET_STUDENT_ATTENDANCE_COMPARISON_KEPALA_SEKOLAH": function() { return /* binding */ PERMISSION_DASHBOARD_WIDGET_STUDENT_ATTENDANCE_COMPARISON_KEPALA_SEKOLAH; },
/* harmony export */   "PERMISSION_DASHBOARD_WIDGET_STUDENT_GRADE_PASS_COMPARISON_KEPALA_SEKOLAH": function() { return /* binding */ PERMISSION_DASHBOARD_WIDGET_STUDENT_GRADE_PASS_COMPARISON_KEPALA_SEKOLAH; },
/* harmony export */   "PERMISSION_DASHBOARD_WIDGET_STUDENT_GRADE_PASS_COMPARISON_YAYASAN": function() { return /* binding */ PERMISSION_DASHBOARD_WIDGET_STUDENT_GRADE_PASS_COMPARISON_YAYASAN; },
/* harmony export */   "PERMISSION_DASHBOARD_WIDGET_STUDENT_GRADUATION_COMPARISON_KEPALA_SEKOLAH": function() { return /* binding */ PERMISSION_DASHBOARD_WIDGET_STUDENT_GRADUATION_COMPARISON_KEPALA_SEKOLAH; },
/* harmony export */   "PERMISSION_DASHBOARD_WIDGET_STUDENT_GRADUATION_COMPARISON_YAYASAN": function() { return /* binding */ PERMISSION_DASHBOARD_WIDGET_STUDENT_GRADUATION_COMPARISON_YAYASAN; },
/* harmony export */   "PERMISSION_DASHBOARD_WIDGET_STUDENT_SCHOOL_FEE_COMPARISON_KEPALA_SEKOLAH": function() { return /* binding */ PERMISSION_DASHBOARD_WIDGET_STUDENT_SCHOOL_FEE_COMPARISON_KEPALA_SEKOLAH; },
/* harmony export */   "PERMISSION_DASHBOARD_WIDGET_STUDENT_SCHOOL_FEE_COMPARISON_YAYASAN": function() { return /* binding */ PERMISSION_DASHBOARD_WIDGET_STUDENT_SCHOOL_FEE_COMPARISON_YAYASAN; },
/* harmony export */   "PERMISSION_DASHBOARD_WIDGET_STUDENT_TOTAL_COMPARISON_KEPALA_SEKOLAH": function() { return /* binding */ PERMISSION_DASHBOARD_WIDGET_STUDENT_TOTAL_COMPARISON_KEPALA_SEKOLAH; },
/* harmony export */   "PERMISSION_DASHBOARD_WIDGET_STUDENT_TOTAL_COMPARISON_YAYASAN": function() { return /* binding */ PERMISSION_DASHBOARD_WIDGET_STUDENT_TOTAL_COMPARISON_YAYASAN; },
/* harmony export */   "PERMISSION_DASHBOARD_WIDGET_TEACHER_CLASS": function() { return /* binding */ PERMISSION_DASHBOARD_WIDGET_TEACHER_CLASS; },
/* harmony export */   "PERMISSION_DASHBOARD_WIDGET_TEACHER_GALLERY": function() { return /* binding */ PERMISSION_DASHBOARD_WIDGET_TEACHER_GALLERY; },
/* harmony export */   "PERMISSION_DASHBOARD_WIDGET_TEACHER_SCHEDULE": function() { return /* binding */ PERMISSION_DASHBOARD_WIDGET_TEACHER_SCHEDULE; },
/* harmony export */   "PERMISSION_DASHBOARD_WIDGET_TEACHER_SUBJECT": function() { return /* binding */ PERMISSION_DASHBOARD_WIDGET_TEACHER_SUBJECT; },
/* harmony export */   "PERMISSION_DETAIL_SCORE_MANDARIN": function() { return /* binding */ PERMISSION_DETAIL_SCORE_MANDARIN; },
/* harmony export */   "PERMISSION_ELECTIVES_INPUT_ATTENDANCE": function() { return /* binding */ PERMISSION_ELECTIVES_INPUT_ATTENDANCE; },
/* harmony export */   "PERMISSION_ELECTIVES_MAPPING_ADD": function() { return /* binding */ PERMISSION_ELECTIVES_MAPPING_ADD; },
/* harmony export */   "PERMISSION_ELECTIVES_MAPPING_DELETE": function() { return /* binding */ PERMISSION_ELECTIVES_MAPPING_DELETE; },
/* harmony export */   "PERMISSION_ELECTIVES_MAPPING_EDIT": function() { return /* binding */ PERMISSION_ELECTIVES_MAPPING_EDIT; },
/* harmony export */   "PERMISSION_ELECTIVES_MAPPING_VIEW": function() { return /* binding */ PERMISSION_ELECTIVES_MAPPING_VIEW; },
/* harmony export */   "PERMISSION_ELECTIVES_MASTER_CATEGORY_ADD": function() { return /* binding */ PERMISSION_ELECTIVES_MASTER_CATEGORY_ADD; },
/* harmony export */   "PERMISSION_ELECTIVES_MASTER_CATEGORY_DELETE": function() { return /* binding */ PERMISSION_ELECTIVES_MASTER_CATEGORY_DELETE; },
/* harmony export */   "PERMISSION_ELECTIVES_MASTER_CATEGORY_EDIT": function() { return /* binding */ PERMISSION_ELECTIVES_MASTER_CATEGORY_EDIT; },
/* harmony export */   "PERMISSION_ELECTIVES_MASTER_CATEGORY_VIEW": function() { return /* binding */ PERMISSION_ELECTIVES_MASTER_CATEGORY_VIEW; },
/* harmony export */   "PERMISSION_ELECTIVES_MASTER_COACH_ADD": function() { return /* binding */ PERMISSION_ELECTIVES_MASTER_COACH_ADD; },
/* harmony export */   "PERMISSION_ELECTIVES_MASTER_COACH_DELETE": function() { return /* binding */ PERMISSION_ELECTIVES_MASTER_COACH_DELETE; },
/* harmony export */   "PERMISSION_ELECTIVES_MASTER_COACH_EDIT": function() { return /* binding */ PERMISSION_ELECTIVES_MASTER_COACH_EDIT; },
/* harmony export */   "PERMISSION_ELECTIVES_MASTER_COACH_VIEW": function() { return /* binding */ PERMISSION_ELECTIVES_MASTER_COACH_VIEW; },
/* harmony export */   "PERMISSION_ELECTIVES_MASTER_ELECTIVES_ADD": function() { return /* binding */ PERMISSION_ELECTIVES_MASTER_ELECTIVES_ADD; },
/* harmony export */   "PERMISSION_ELECTIVES_MASTER_ELECTIVES_DELETE": function() { return /* binding */ PERMISSION_ELECTIVES_MASTER_ELECTIVES_DELETE; },
/* harmony export */   "PERMISSION_ELECTIVES_MASTER_ELECTIVES_EDIT": function() { return /* binding */ PERMISSION_ELECTIVES_MASTER_ELECTIVES_EDIT; },
/* harmony export */   "PERMISSION_ELECTIVES_MASTER_ELECTIVES_VIEW": function() { return /* binding */ PERMISSION_ELECTIVES_MASTER_ELECTIVES_VIEW; },
/* harmony export */   "PERMISSION_ELECTIVES_PARTICIPANT_ADD": function() { return /* binding */ PERMISSION_ELECTIVES_PARTICIPANT_ADD; },
/* harmony export */   "PERMISSION_ELECTIVES_PARTICIPANT_DELETE": function() { return /* binding */ PERMISSION_ELECTIVES_PARTICIPANT_DELETE; },
/* harmony export */   "PERMISSION_ELECTIVES_PARTICIPANT_EDIT": function() { return /* binding */ PERMISSION_ELECTIVES_PARTICIPANT_EDIT; },
/* harmony export */   "PERMISSION_ELECTIVES_PARTICIPANT_VIEW": function() { return /* binding */ PERMISSION_ELECTIVES_PARTICIPANT_VIEW; },
/* harmony export */   "PERMISSION_ELECTIVES_RULE_ADD": function() { return /* binding */ PERMISSION_ELECTIVES_RULE_ADD; },
/* harmony export */   "PERMISSION_ELECTIVES_RULE_DELETE": function() { return /* binding */ PERMISSION_ELECTIVES_RULE_DELETE; },
/* harmony export */   "PERMISSION_ELECTIVES_RULE_EDIT": function() { return /* binding */ PERMISSION_ELECTIVES_RULE_EDIT; },
/* harmony export */   "PERMISSION_ELECTIVES_RULE_VIEW": function() { return /* binding */ PERMISSION_ELECTIVES_RULE_VIEW; },
/* harmony export */   "PERMISSION_ELECTIVES_SCP_ONLINE_REGISTRATION": function() { return /* binding */ PERMISSION_ELECTIVES_SCP_ONLINE_REGISTRATION; },
/* harmony export */   "PERMISSION_EVENT_CALENDAR_ADD": function() { return /* binding */ PERMISSION_EVENT_CALENDAR_ADD; },
/* harmony export */   "PERMISSION_EVENT_CALENDAR_EDIT": function() { return /* binding */ PERMISSION_EVENT_CALENDAR_EDIT; },
/* harmony export */   "PERMISSION_EVENT_CALENDAR_REMOVE": function() { return /* binding */ PERMISSION_EVENT_CALENDAR_REMOVE; },
/* harmony export */   "PERMISSION_EVENT_CALENDAR_VIEW": function() { return /* binding */ PERMISSION_EVENT_CALENDAR_VIEW; },
/* harmony export */   "PERMISSION_EVENT_CATEGORY_ADD": function() { return /* binding */ PERMISSION_EVENT_CATEGORY_ADD; },
/* harmony export */   "PERMISSION_EVENT_CATEGORY_EDIT": function() { return /* binding */ PERMISSION_EVENT_CATEGORY_EDIT; },
/* harmony export */   "PERMISSION_EVENT_CATEGORY_REMOVE": function() { return /* binding */ PERMISSION_EVENT_CATEGORY_REMOVE; },
/* harmony export */   "PERMISSION_EVENT_CATEGORY_VIEW": function() { return /* binding */ PERMISSION_EVENT_CATEGORY_VIEW; },
/* harmony export */   "PERMISSION_FINANCE_ADD": function() { return /* binding */ PERMISSION_FINANCE_ADD; },
/* harmony export */   "PERMISSION_FINANCE_DELETE": function() { return /* binding */ PERMISSION_FINANCE_DELETE; },
/* harmony export */   "PERMISSION_FINANCE_EDIT": function() { return /* binding */ PERMISSION_FINANCE_EDIT; },
/* harmony export */   "PERMISSION_FINANCE_VIEW": function() { return /* binding */ PERMISSION_FINANCE_VIEW; },
/* harmony export */   "PERMISSION_GALLERY_ADMIN_VIEW": function() { return /* binding */ PERMISSION_GALLERY_ADMIN_VIEW; },
/* harmony export */   "PERMISSION_GALLERY_ALBUM_DELETE": function() { return /* binding */ PERMISSION_GALLERY_ALBUM_DELETE; },
/* harmony export */   "PERMISSION_GALLERY_ALBUM_EDIT": function() { return /* binding */ PERMISSION_GALLERY_ALBUM_EDIT; },
/* harmony export */   "PERMISSION_GALLERY_ALBUM_PUBLISH": function() { return /* binding */ PERMISSION_GALLERY_ALBUM_PUBLISH; },
/* harmony export */   "PERMISSION_GALLERY_ALBUM_UPLOAD": function() { return /* binding */ PERMISSION_GALLERY_ALBUM_UPLOAD; },
/* harmony export */   "PERMISSION_GALLERY_ALBUM_VIEW": function() { return /* binding */ PERMISSION_GALLERY_ALBUM_VIEW; },
/* harmony export */   "PERMISSION_GALLERY_NEWSLETTERS_DELETE": function() { return /* binding */ PERMISSION_GALLERY_NEWSLETTERS_DELETE; },
/* harmony export */   "PERMISSION_GALLERY_NEWSLETTERS_EDIT": function() { return /* binding */ PERMISSION_GALLERY_NEWSLETTERS_EDIT; },
/* harmony export */   "PERMISSION_GALLERY_NEWSLETTERS_UPLOAD": function() { return /* binding */ PERMISSION_GALLERY_NEWSLETTERS_UPLOAD; },
/* harmony export */   "PERMISSION_GALLERY_NEWSLETTERS_VIEW": function() { return /* binding */ PERMISSION_GALLERY_NEWSLETTERS_VIEW; },
/* harmony export */   "PERMISSION_GALLERY_PARENT_VIEW": function() { return /* binding */ PERMISSION_GALLERY_PARENT_VIEW; },
/* harmony export */   "PERMISSION_GRADUATE_APPROVAL_VIEW": function() { return /* binding */ PERMISSION_GRADUATE_APPROVAL_VIEW; },
/* harmony export */   "PERMISSION_GRADUATE_STATUS_VIEW": function() { return /* binding */ PERMISSION_GRADUATE_STATUS_VIEW; },
/* harmony export */   "PERMISSION_HOMEWORK_CALENDAR_ADD": function() { return /* binding */ PERMISSION_HOMEWORK_CALENDAR_ADD; },
/* harmony export */   "PERMISSION_HOMEWORK_CALENDAR_DELETE": function() { return /* binding */ PERMISSION_HOMEWORK_CALENDAR_DELETE; },
/* harmony export */   "PERMISSION_HOMEWORK_CALENDAR_EDIT": function() { return /* binding */ PERMISSION_HOMEWORK_CALENDAR_EDIT; },
/* harmony export */   "PERMISSION_HOMEWORK_CALENDAR_VIEW": function() { return /* binding */ PERMISSION_HOMEWORK_CALENDAR_VIEW; },
/* harmony export */   "PERMISSION_HOMEWORK_SETUP_ADD": function() { return /* binding */ PERMISSION_HOMEWORK_SETUP_ADD; },
/* harmony export */   "PERMISSION_HOMEWORK_SETUP_DELETE": function() { return /* binding */ PERMISSION_HOMEWORK_SETUP_DELETE; },
/* harmony export */   "PERMISSION_HOMEWORK_SETUP_EDIT": function() { return /* binding */ PERMISSION_HOMEWORK_SETUP_EDIT; },
/* harmony export */   "PERMISSION_HOMEWORK_SETUP_VIEW": function() { return /* binding */ PERMISSION_HOMEWORK_SETUP_VIEW; },
/* harmony export */   "PERMISSION_IMPORTANT_INFORMATION_VIEW": function() { return /* binding */ PERMISSION_IMPORTANT_INFORMATION_VIEW; },
/* harmony export */   "PERMISSION_INVITATION_PLANNER_VIEW": function() { return /* binding */ PERMISSION_INVITATION_PLANNER_VIEW; },
/* harmony export */   "PERMISSION_ITEM_APPROVAL_BOOK_EXPORT": function() { return /* binding */ PERMISSION_ITEM_APPROVAL_BOOK_EXPORT; },
/* harmony export */   "PERMISSION_ITEM_APPROVAL_BOOK_REJECT_APPROVE": function() { return /* binding */ PERMISSION_ITEM_APPROVAL_BOOK_REJECT_APPROVE; },
/* harmony export */   "PERMISSION_ITEM_APPROVAL_BOOK_VIEW": function() { return /* binding */ PERMISSION_ITEM_APPROVAL_BOOK_VIEW; },
/* harmony export */   "PERMISSION_ITEM_APPROVAL_OTHERS_EXPORT": function() { return /* binding */ PERMISSION_ITEM_APPROVAL_OTHERS_EXPORT; },
/* harmony export */   "PERMISSION_ITEM_APPROVAL_OTHERS_REJECT_APPROVE": function() { return /* binding */ PERMISSION_ITEM_APPROVAL_OTHERS_REJECT_APPROVE; },
/* harmony export */   "PERMISSION_ITEM_APPROVAL_OTHERS_VIEW": function() { return /* binding */ PERMISSION_ITEM_APPROVAL_OTHERS_VIEW; },
/* harmony export */   "PERMISSION_ITEM_APPROVAL_STATIONERY_EXPORT": function() { return /* binding */ PERMISSION_ITEM_APPROVAL_STATIONERY_EXPORT; },
/* harmony export */   "PERMISSION_ITEM_APPROVAL_STATIONERY_REJECT_APPROVE": function() { return /* binding */ PERMISSION_ITEM_APPROVAL_STATIONERY_REJECT_APPROVE; },
/* harmony export */   "PERMISSION_ITEM_APPROVAL_STATIONERY_VIEW": function() { return /* binding */ PERMISSION_ITEM_APPROVAL_STATIONERY_VIEW; },
/* harmony export */   "PERMISSION_ITEM_APPROVAL_UNIFORM_EXPORT": function() { return /* binding */ PERMISSION_ITEM_APPROVAL_UNIFORM_EXPORT; },
/* harmony export */   "PERMISSION_ITEM_APPROVAL_UNIFORM_REJECT_APPROVE": function() { return /* binding */ PERMISSION_ITEM_APPROVAL_UNIFORM_REJECT_APPROVE; },
/* harmony export */   "PERMISSION_ITEM_APPROVAL_UNIFORM_VIEW": function() { return /* binding */ PERMISSION_ITEM_APPROVAL_UNIFORM_VIEW; },
/* harmony export */   "PERMISSION_ITEM_APPROVAL_VIEW": function() { return /* binding */ PERMISSION_ITEM_APPROVAL_VIEW; },
/* harmony export */   "PERMISSION_LETTERS_VIEW": function() { return /* binding */ PERMISSION_LETTERS_VIEW; },
/* harmony export */   "PERMISSION_LIBRARY_BORROW_ADD": function() { return /* binding */ PERMISSION_LIBRARY_BORROW_ADD; },
/* harmony export */   "PERMISSION_LIBRARY_BORROW_DELETE": function() { return /* binding */ PERMISSION_LIBRARY_BORROW_DELETE; },
/* harmony export */   "PERMISSION_LIBRARY_BORROW_EDIT": function() { return /* binding */ PERMISSION_LIBRARY_BORROW_EDIT; },
/* harmony export */   "PERMISSION_LIBRARY_BORROW_VIEW": function() { return /* binding */ PERMISSION_LIBRARY_BORROW_VIEW; },
/* harmony export */   "PERMISSION_LIBRARY_CATEGORY_ADD": function() { return /* binding */ PERMISSION_LIBRARY_CATEGORY_ADD; },
/* harmony export */   "PERMISSION_LIBRARY_CATEGORY_DELETE": function() { return /* binding */ PERMISSION_LIBRARY_CATEGORY_DELETE; },
/* harmony export */   "PERMISSION_LIBRARY_CATEGORY_EDIT": function() { return /* binding */ PERMISSION_LIBRARY_CATEGORY_EDIT; },
/* harmony export */   "PERMISSION_LIBRARY_CATEGORY_VIEW": function() { return /* binding */ PERMISSION_LIBRARY_CATEGORY_VIEW; },
/* harmony export */   "PERMISSION_LIBRARY_COLLECTION_ADD": function() { return /* binding */ PERMISSION_LIBRARY_COLLECTION_ADD; },
/* harmony export */   "PERMISSION_LIBRARY_COLLECTION_DELETE": function() { return /* binding */ PERMISSION_LIBRARY_COLLECTION_DELETE; },
/* harmony export */   "PERMISSION_LIBRARY_COLLECTION_EDIT": function() { return /* binding */ PERMISSION_LIBRARY_COLLECTION_EDIT; },
/* harmony export */   "PERMISSION_LIBRARY_COLLECTION_VIEW": function() { return /* binding */ PERMISSION_LIBRARY_COLLECTION_VIEW; },
/* harmony export */   "PERMISSION_LIBRARY_COLLECTION_EXPORT_EXCEL": function() { return /* binding */ PERMISSION_LIBRARY_COLLECTION_EXPORT_EXCEL; },
/* harmony export */   "PERMISSION_LIBRARY_COLLECTION_UPLOAD": function() { return /* binding */ PERMISSION_LIBRARY_COLLECTION_UPLOAD; },
/* harmony export */   "PERMISSION_LIBRARY_FORMAT_ADD": function() { return /* binding */ PERMISSION_LIBRARY_FORMAT_ADD; },
/* harmony export */   "PERMISSION_LIBRARY_FORMAT_DELETE": function() { return /* binding */ PERMISSION_LIBRARY_FORMAT_DELETE; },
/* harmony export */   "PERMISSION_LIBRARY_FORMAT_EDIT": function() { return /* binding */ PERMISSION_LIBRARY_FORMAT_EDIT; },
/* harmony export */   "PERMISSION_LIBRARY_FORMAT_VIEW": function() { return /* binding */ PERMISSION_LIBRARY_FORMAT_VIEW; },
/* harmony export */   "PERMISSION_LIBRARY_LOCATION_SHELVES_ADD": function() { return /* binding */ PERMISSION_LIBRARY_LOCATION_SHELVES_ADD; },
/* harmony export */   "PERMISSION_LIBRARY_LOCATION_SHELVES_DELETE": function() { return /* binding */ PERMISSION_LIBRARY_LOCATION_SHELVES_DELETE; },
/* harmony export */   "PERMISSION_LIBRARY_LOCATION_SHELVES_EDIT": function() { return /* binding */ PERMISSION_LIBRARY_LOCATION_SHELVES_EDIT; },
/* harmony export */   "PERMISSION_LIBRARY_LOCATION_SHELVES_VIEW": function() { return /* binding */ PERMISSION_LIBRARY_LOCATION_SHELVES_VIEW; },
/* harmony export */   "PERMISSION_LIBRARY_PUBLISHER_ADD": function() { return /* binding */ PERMISSION_LIBRARY_PUBLISHER_ADD; },
/* harmony export */   "PERMISSION_LIBRARY_PUBLISHER_DELETE": function() { return /* binding */ PERMISSION_LIBRARY_PUBLISHER_DELETE; },
/* harmony export */   "PERMISSION_LIBRARY_PUBLISHER_EDIT": function() { return /* binding */ PERMISSION_LIBRARY_PUBLISHER_EDIT; },
/* harmony export */   "PERMISSION_LIBRARY_PUBLISHER_VIEW": function() { return /* binding */ PERMISSION_LIBRARY_PUBLISHER_VIEW; },
/* harmony export */   "PERMISSION_LIBRARY_RETURN_ADD": function() { return /* binding */ PERMISSION_LIBRARY_RETURN_ADD; },
/* harmony export */   "PERMISSION_LIBRARY_RETURN_DELETE": function() { return /* binding */ PERMISSION_LIBRARY_RETURN_DELETE; },
/* harmony export */   "PERMISSION_LIBRARY_RETURN_EDIT": function() { return /* binding */ PERMISSION_LIBRARY_RETURN_EDIT; },
/* harmony export */   "PERMISSION_LIBRARY_RETURN_VIEW": function() { return /* binding */ PERMISSION_LIBRARY_RETURN_VIEW; },
/* harmony export */   "PERMISSION_LIBRARY_RULE_SETTING": function() { return /* binding */ PERMISSION_LIBRARY_RULE_SETTING; },
/* harmony export */   "PERMISSION_LIBRARY_SETTING_RULE_VIEW": function() { return /* binding */ PERMISSION_LIBRARY_SETTING_RULE_VIEW; },
/* harmony export */   "PERMISSION_LIBRARY_SETTING_RULE_ADD": function() { return /* binding */ PERMISSION_LIBRARY_SETTING_RULE_ADD; },
/* harmony export */   "PERMISSION_LIBRARY_SETTING_RULE_DELETE": function() { return /* binding */ PERMISSION_LIBRARY_SETTING_RULE_DELETE; },
/* harmony export */   "PERMISSION_LIBRARY_TRANSACTION_HISTORY_ADD": function() { return /* binding */ PERMISSION_LIBRARY_TRANSACTION_HISTORY_ADD; },
/* harmony export */   "PERMISSION_LIBRARY_TRANSACTION_HISTORY_DELETE": function() { return /* binding */ PERMISSION_LIBRARY_TRANSACTION_HISTORY_DELETE; },
/* harmony export */   "PERMISSION_LIBRARY_TRANSACTION_HISTORY_EDIT": function() { return /* binding */ PERMISSION_LIBRARY_TRANSACTION_HISTORY_EDIT; },
/* harmony export */   "PERMISSION_LIBRARY_TRANSACTION_HISTORY_VIEW": function() { return /* binding */ PERMISSION_LIBRARY_TRANSACTION_HISTORY_VIEW; },
/* harmony export */   "PERMISSION_LIBRARY_TRANSACTION_HISTORY_EXPORT_EXCEL": function() { return /* binding */ PERMISSION_LIBRARY_TRANSACTION_HISTORY_EXPORT_EXCEL; },
/* harmony export */   "PERMISSION_LIBRARY_TRANSACTION_HISTORY_UPLOAD": function() { return /* binding */ PERMISSION_LIBRARY_TRANSACTION_HISTORY_UPLOAD; },
/* harmony export */   "PERMISSION_LIBRARY_VIEW_CATEGORY": function() { return /* binding */ PERMISSION_LIBRARY_VIEW_CATEGORY; },
/* harmony export */   "PERMISSION_LIBRARY_VIEW_COLLECTION": function() { return /* binding */ PERMISSION_LIBRARY_VIEW_COLLECTION; },
/* harmony export */   "PERMISSION_LIBRARY_VIEW_FORMAT": function() { return /* binding */ PERMISSION_LIBRARY_VIEW_FORMAT; },
/* harmony export */   "PERMISSION_LIBRARY_VIEW_LOCATION": function() { return /* binding */ PERMISSION_LIBRARY_VIEW_LOCATION; },
/* harmony export */   "PERMISSION_LIBRARY_VIEW_PUBLISHER": function() { return /* binding */ PERMISSION_LIBRARY_VIEW_PUBLISHER; },
/* harmony export */   "PERMISSION_LIBRARY_VIEW_SETTING": function() { return /* binding */ PERMISSION_LIBRARY_VIEW_SETTING; },
/* harmony export */   "PERMISSION_LIST_OF_USERNAME_RESET_PARENT_PASSWORD": function() { return /* binding */ PERMISSION_LIST_OF_USERNAME_RESET_PARENT_PASSWORD; },
/* harmony export */   "PERMISSION_LIST_OF_USERNAME_RESET_STUDENT_PASSWORD": function() { return /* binding */ PERMISSION_LIST_OF_USERNAME_RESET_STUDENT_PASSWORD; },
/* harmony export */   "PERMISSION_LMS_ASSIGNMENT_ADD": function() { return /* binding */ PERMISSION_LMS_ASSIGNMENT_ADD; },
/* harmony export */   "PERMISSION_LMS_ASSIGNMENT_DELETE": function() { return /* binding */ PERMISSION_LMS_ASSIGNMENT_DELETE; },
/* harmony export */   "PERMISSION_LMS_ASSIGNMENT_EDIT": function() { return /* binding */ PERMISSION_LMS_ASSIGNMENT_EDIT; },
/* harmony export */   "PERMISSION_LMS_ASSIGNMENT_REPORT": function() { return /* binding */ PERMISSION_LMS_ASSIGNMENT_REPORT; },
/* harmony export */   "PERMISSION_LMS_ASSIGNMENT_REPORT_PARTICIPANT": function() { return /* binding */ PERMISSION_LMS_ASSIGNMENT_REPORT_PARTICIPANT; },
/* harmony export */   "PERMISSION_LMS_ASSIGNMENT_REPORT_SUMMARY": function() { return /* binding */ PERMISSION_LMS_ASSIGNMENT_REPORT_SUMMARY; },
/* harmony export */   "PERMISSION_LMS_ASSIGNMENT_VIEW": function() { return /* binding */ PERMISSION_LMS_ASSIGNMENT_VIEW; },
/* harmony export */   "PERMISSION_LMS_COURSE_ADD": function() { return /* binding */ PERMISSION_LMS_COURSE_ADD; },
/* harmony export */   "PERMISSION_LMS_COURSE_DELETE": function() { return /* binding */ PERMISSION_LMS_COURSE_DELETE; },
/* harmony export */   "PERMISSION_LMS_COURSE_DETAIL": function() { return /* binding */ PERMISSION_LMS_COURSE_DETAIL; },
/* harmony export */   "PERMISSION_LMS_COURSE_EDIT": function() { return /* binding */ PERMISSION_LMS_COURSE_EDIT; },
/* harmony export */   "PERMISSION_LMS_COURSE_VIEW": function() { return /* binding */ PERMISSION_LMS_COURSE_VIEW; },
/* harmony export */   "PERMISSION_LMS_DASHBOARD_WIDGET_QUESTION": function() { return /* binding */ PERMISSION_LMS_DASHBOARD_WIDGET_QUESTION; },
/* harmony export */   "PERMISSION_LMS_DASHBOARD_WIDGET_QUESTION_TYPE": function() { return /* binding */ PERMISSION_LMS_DASHBOARD_WIDGET_QUESTION_TYPE; },
/* harmony export */   "PERMISSION_LMS_DASHBOARD_WIDGET_QUIZ": function() { return /* binding */ PERMISSION_LMS_DASHBOARD_WIDGET_QUIZ; },
/* harmony export */   "PERMISSION_LMS_DASHBOARD_WIDGET_STUDENT_PARTICIPATION": function() { return /* binding */ PERMISSION_LMS_DASHBOARD_WIDGET_STUDENT_PARTICIPATION; },
/* harmony export */   "PERMISSION_LMS_DASHBOARD_WIDGET_STUDENT_SCORE": function() { return /* binding */ PERMISSION_LMS_DASHBOARD_WIDGET_STUDENT_SCORE; },
/* harmony export */   "PERMISSION_LMS_DASHBOARD_WIDGET_TOTAL_CONTENT": function() { return /* binding */ PERMISSION_LMS_DASHBOARD_WIDGET_TOTAL_CONTENT; },
/* harmony export */   "PERMISSION_LMS_DASHBOARD_WIDGET_TOTAL_CONTENT_TEACHER": function() { return /* binding */ PERMISSION_LMS_DASHBOARD_WIDGET_TOTAL_CONTENT_TEACHER; },
/* harmony export */   "PERMISSION_LMS_FORUM_ADD": function() { return /* binding */ PERMISSION_LMS_FORUM_ADD; },
/* harmony export */   "PERMISSION_LMS_FORUM_DELETE": function() { return /* binding */ PERMISSION_LMS_FORUM_DELETE; },
/* harmony export */   "PERMISSION_LMS_FORUM_EDIT": function() { return /* binding */ PERMISSION_LMS_FORUM_EDIT; },
/* harmony export */   "PERMISSION_LMS_FORUM_POST_ADD": function() { return /* binding */ PERMISSION_LMS_FORUM_POST_ADD; },
/* harmony export */   "PERMISSION_LMS_FORUM_POST_VIEW": function() { return /* binding */ PERMISSION_LMS_FORUM_POST_VIEW; },
/* harmony export */   "PERMISSION_LMS_FORUM_VIEW": function() { return /* binding */ PERMISSION_LMS_FORUM_VIEW; },
/* harmony export */   "PERMISSION_LMS_QUESTION_BANK_ADD": function() { return /* binding */ PERMISSION_LMS_QUESTION_BANK_ADD; },
/* harmony export */   "PERMISSION_LMS_QUESTION_BANK_DELETE": function() { return /* binding */ PERMISSION_LMS_QUESTION_BANK_DELETE; },
/* harmony export */   "PERMISSION_LMS_QUESTION_BANK_EDIT": function() { return /* binding */ PERMISSION_LMS_QUESTION_BANK_EDIT; },
/* harmony export */   "PERMISSION_LMS_QUESTION_BANK_VIEW": function() { return /* binding */ PERMISSION_LMS_QUESTION_BANK_VIEW; },
/* harmony export */   "PERMISSION_LMS_QUIZ_ADD": function() { return /* binding */ PERMISSION_LMS_QUIZ_ADD; },
/* harmony export */   "PERMISSION_LMS_QUIZ_DELETE": function() { return /* binding */ PERMISSION_LMS_QUIZ_DELETE; },
/* harmony export */   "PERMISSION_LMS_QUIZ_EDIT": function() { return /* binding */ PERMISSION_LMS_QUIZ_EDIT; },
/* harmony export */   "PERMISSION_LMS_QUIZ_EXPIRED": function() { return /* binding */ PERMISSION_LMS_QUIZ_EXPIRED; },
/* harmony export */   "PERMISSION_LMS_QUIZ_REPORT": function() { return /* binding */ PERMISSION_LMS_QUIZ_REPORT; },
/* harmony export */   "PERMISSION_LMS_QUIZ_REPORT_PARTICIPANT": function() { return /* binding */ PERMISSION_LMS_QUIZ_REPORT_PARTICIPANT; },
/* harmony export */   "PERMISSION_LMS_QUIZ_REPORT_QUESTION": function() { return /* binding */ PERMISSION_LMS_QUIZ_REPORT_QUESTION; },
/* harmony export */   "PERMISSION_LMS_QUIZ_REPORT_SUMMARY": function() { return /* binding */ PERMISSION_LMS_QUIZ_REPORT_SUMMARY; },
/* harmony export */   "PERMISSION_LMS_QUIZ_RESULT": function() { return /* binding */ PERMISSION_LMS_QUIZ_RESULT; },
/* harmony export */   "PERMISSION_LMS_QUIZ_STUDENT": function() { return /* binding */ PERMISSION_LMS_QUIZ_STUDENT; },
/* harmony export */   "PERMISSION_LMS_QUIZ_VIEW": function() { return /* binding */ PERMISSION_LMS_QUIZ_VIEW; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_NEW_STUDENTS": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_NEW_STUDENTS; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_STUDENT_SCORE_HIGHEST_LOWEST": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_STUDENT_SCORE_HIGHEST_LOWEST; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_ACCESS_LOG": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_ACCESS_LOG; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_ELECTIVES_ATTENDANCE": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_ELECTIVES_ATTENDANCE; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_ELECTIVES_REGISTRATION": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_ELECTIVES_REGISTRATION; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_GRADE_PASS_REPORT": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_GRADE_PASS_REPORT; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_LEARNING_JOURNEY": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_LEARNING_JOURNEY; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_LEGGER": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_LEGGER; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_LIST_OF_USERNAME": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_LIST_OF_USERNAME; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_LMS_REPORT": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_LMS_REPORT; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_MANDARIN_REPORT": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_MANDARIN_REPORT; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_MERIT_DEMERIT_SCORE_SUMMARY": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_MERIT_DEMERIT_SCORE_SUMMARY; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_PENDING_INPUT_SCORE": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_PENDING_INPUT_SCORE; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_RECAP_MERIT_DEMERIT": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_RECAP_MERIT_DEMERIT; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_RECAP_STUDENT_SCORE": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_RECAP_STUDENT_SCORE; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_RSVP_PARTICIPANT": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_RSVP_PARTICIPANT; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_SCHOOL_FEE_REPORT": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_SCHOOL_FEE_REPORT; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_SCORE_COMPETENCIES": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_SCORE_COMPETENCIES; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_STAFF_LIST_OF_USERNAME": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_STAFF_LIST_OF_USERNAME; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_STUDENT_ACHIEVEMENT_REPORT": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_STUDENT_ACHIEVEMENT_REPORT; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_STUDENT_ATTENDANCE": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_STUDENT_ATTENDANCE; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_STUDENT_ATTENDANCE_SUMMARY": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_STUDENT_ATTENDANCE_SUMMARY; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_STUDENT_INTERNSHIP_REPORT": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_STUDENT_INTERNSHIP_REPORT; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_STUDENT_LIST_OF_USERNAME": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_STUDENT_LIST_OF_USERNAME; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_SURVEY_REPORT": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_SURVEY_REPORT; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_TEACHER_ACHIEVEMENT_REPORT": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_TEACHER_ACHIEVEMENT_REPORT; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_TEACHER_SKILL_REPORT": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_TEACHER_SKILL_REPORT; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_TOTAL_STUDENT": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_TOTAL_STUDENT; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_UNREGISTERED_EXCUL": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_UNREGISTERED_EXCUL; },
/* harmony export */   "PERMISSION_MANAGEMENT_REPORT_VIEW_UNSUBMITTED_SCORE": function() { return /* binding */ PERMISSION_MANAGEMENT_REPORT_VIEW_UNSUBMITTED_SCORE; },
/* harmony export */   "PERMISSION_MAPPING_REPORT_ADD": function() { return /* binding */ PERMISSION_MAPPING_REPORT_ADD; },
/* harmony export */   "PERMISSION_MAPPING_REPORT_DELETE": function() { return /* binding */ PERMISSION_MAPPING_REPORT_DELETE; },
/* harmony export */   "PERMISSION_MAPPING_REPORT_EDIT": function() { return /* binding */ PERMISSION_MAPPING_REPORT_EDIT; },
/* harmony export */   "PERMISSION_MAPPING_REPORT_VIEW": function() { return /* binding */ PERMISSION_MAPPING_REPORT_VIEW; },
/* harmony export */   "PERMISSION_MASTER_STORE_BOOK_ADD": function() { return /* binding */ PERMISSION_MASTER_STORE_BOOK_ADD; },
/* harmony export */   "PERMISSION_MASTER_STORE_BOOK_DELETE": function() { return /* binding */ PERMISSION_MASTER_STORE_BOOK_DELETE; },
/* harmony export */   "PERMISSION_MASTER_STORE_BOOK_EDIT": function() { return /* binding */ PERMISSION_MASTER_STORE_BOOK_EDIT; },
/* harmony export */   "PERMISSION_MASTER_STORE_BOOK_VIEW": function() { return /* binding */ PERMISSION_MASTER_STORE_BOOK_VIEW; },
/* harmony export */   "PERMISSION_MASTER_STORE_OTHERS_ADD": function() { return /* binding */ PERMISSION_MASTER_STORE_OTHERS_ADD; },
/* harmony export */   "PERMISSION_MASTER_STORE_OTHERS_DELETE": function() { return /* binding */ PERMISSION_MASTER_STORE_OTHERS_DELETE; },
/* harmony export */   "PERMISSION_MASTER_STORE_OTHERS_EDIT": function() { return /* binding */ PERMISSION_MASTER_STORE_OTHERS_EDIT; },
/* harmony export */   "PERMISSION_MASTER_STORE_OTHERS_VIEW": function() { return /* binding */ PERMISSION_MASTER_STORE_OTHERS_VIEW; },
/* harmony export */   "PERMISSION_MASTER_STORE_STATIONERY_ADD": function() { return /* binding */ PERMISSION_MASTER_STORE_STATIONERY_ADD; },
/* harmony export */   "PERMISSION_MASTER_STORE_STATIONERY_DELETE": function() { return /* binding */ PERMISSION_MASTER_STORE_STATIONERY_DELETE; },
/* harmony export */   "PERMISSION_MASTER_STORE_STATIONERY_EDIT": function() { return /* binding */ PERMISSION_MASTER_STORE_STATIONERY_EDIT; },
/* harmony export */   "PERMISSION_MASTER_STORE_STATIONERY_VIEW": function() { return /* binding */ PERMISSION_MASTER_STORE_STATIONERY_VIEW; },
/* harmony export */   "PERMISSION_MASTER_STORE_UNIFORM_ADD": function() { return /* binding */ PERMISSION_MASTER_STORE_UNIFORM_ADD; },
/* harmony export */   "PERMISSION_MASTER_STORE_UNIFORM_DELETE": function() { return /* binding */ PERMISSION_MASTER_STORE_UNIFORM_DELETE; },
/* harmony export */   "PERMISSION_MASTER_STORE_UNIFORM_EDIT": function() { return /* binding */ PERMISSION_MASTER_STORE_UNIFORM_EDIT; },
/* harmony export */   "PERMISSION_MASTER_STORE_UNIFORM_VIEW": function() { return /* binding */ PERMISSION_MASTER_STORE_UNIFORM_VIEW; },
/* harmony export */   "PERMISSION_MASTER_STORE_VIEW": function() { return /* binding */ PERMISSION_MASTER_STORE_VIEW; },
/* harmony export */   "PERMISSION_MASTER_SUBJECT_ADD": function() { return /* binding */ PERMISSION_MASTER_SUBJECT_ADD; },
/* harmony export */   "PERMISSION_MASTER_SUBJECT_ADD_EXISTING": function() { return /* binding */ PERMISSION_MASTER_SUBJECT_ADD_EXISTING; },
/* harmony export */   "PERMISSION_MASTER_SUBJECT_DELETE": function() { return /* binding */ PERMISSION_MASTER_SUBJECT_DELETE; },
/* harmony export */   "PERMISSION_MASTER_SUBJECT_EDIT": function() { return /* binding */ PERMISSION_MASTER_SUBJECT_EDIT; },
/* harmony export */   "PERMISSION_MASTER_SUBJECT_VIEW": function() { return /* binding */ PERMISSION_MASTER_SUBJECT_VIEW; },
/* harmony export */   "PERMISSION_MASTER_CATEGORY_ADD": function() { return /* binding */ PERMISSION_MASTER_CATEGORY_ADD; },
/* harmony export */   "PERMISSION_MASTER_CATEGORY_EDIT": function() { return /* binding */ PERMISSION_MASTER_CATEGORY_EDIT; },
/* harmony export */   "PERMISSION_MASTER_CATEGORY_DELETE": function() { return /* binding */ PERMISSION_MASTER_CATEGORY_DELETE; },
/* harmony export */   "PERMISSION_MASTER_CATEGORY_VIEW": function() { return /* binding */ PERMISSION_MASTER_CATEGORY_VIEW; },
/* harmony export */   "PERMISSION_MASTER_COACH_ADD": function() { return /* binding */ PERMISSION_MASTER_COACH_ADD; },
/* harmony export */   "PERMISSION_MASTER_COACH_PROFILE_VIEW": function() { return /* binding */ PERMISSION_MASTER_COACH_PROFILE_VIEW; },
/* harmony export */   "PERMISSION_MASTER_COACH_VIEW": function() { return /* binding */ PERMISSION_MASTER_COACH_VIEW; },
/* harmony export */   "PERMISSION_MASTER_EXTRACURRICULAR_ADD": function() { return /* binding */ PERMISSION_MASTER_EXTRACURRICULAR_ADD; },
/* harmony export */   "PERMISSION_MASTER_EXTRACURRICULAR_VIEW": function() { return /* binding */ PERMISSION_MASTER_EXTRACURRICULAR_VIEW; },
/* harmony export */   "PERMISSION_MASTER_EXTRACURRICULAR_EXPORT_EXCEL": function() { return /* binding */ PERMISSION_MASTER_EXTRACURRICULAR_EXPORT_EXCEL; },
/* harmony export */   "PERMISSION_MASTER_EXTRACURRICULAR_UPLOAD": function() { return /* binding */ PERMISSION_MASTER_EXTRACURRICULAR_UPLOAD; },
/* harmony export */   "PERMISSION_MASTER_EXTRACURRICULAR_COPY_EXISTING": function() { return /* binding */ PERMISSION_MASTER_EXTRACURRICULAR_COPY_EXISTING; },
/* harmony export */   "PERMISSION_MASTER_EXTRACURRICULAR_DELETE": function() { return /* binding */ PERMISSION_MASTER_EXTRACURRICULAR_DELETE; },
/* harmony export */   "PERMISSION_MASTER_EXTRACURRICULAR_EDIT": function() { return /* binding */ PERMISSION_MASTER_EXTRACURRICULAR_EDIT; },
/* harmony export */   "PERMISSION_EXTRACURRICULAR_RULE_VIEW": function() { return /* binding */ PERMISSION_EXTRACURRICULAR_RULE_VIEW; },
/* harmony export */   "PERMISSION_EXTRACURRICULAR_RULE_ADD": function() { return /* binding */ PERMISSION_EXTRACURRICULAR_RULE_ADD; },
/* harmony export */   "PERMISSION_EXTRACURRICULAR_RULE_EDIT": function() { return /* binding */ PERMISSION_EXTRACURRICULAR_RULE_EDIT; },
/* harmony export */   "PERMISSION_EXTRACURRICULAR_RULE_DELETE": function() { return /* binding */ PERMISSION_EXTRACURRICULAR_RULE_DELETE; },
/* harmony export */   "PERMISSION_EXTRACURRICULAR_RULE_CHANGE_STATUS": function() { return /* binding */ PERMISSION_EXTRACURRICULAR_RULE_CHANGE_STATUS; },
/* harmony export */   "PERMISSION_EXTRACURRICULAR_ATTENDANCE_VIEW": function() { return /* binding */ PERMISSION_EXTRACURRICULAR_ATTENDANCE_VIEW; },
/* harmony export */   "PERMISSION_EXTRACURRICULAR_ATTENDANCE_ENTRY": function() { return /* binding */ PERMISSION_EXTRACURRICULAR_ATTENDANCE_ENTRY; },
/* harmony export */   "PERMISSION_EXTRACURRICULAR_ATTENDANCE_EDIT": function() { return /* binding */ PERMISSION_EXTRACURRICULAR_ATTENDANCE_EDIT; },
/* harmony export */   "PERMISSION_EXTRACURRICULAR_ATTENDANCE_DELETE": function() { return /* binding */ PERMISSION_EXTRACURRICULAR_ATTENDANCE_DELETE; },
/* harmony export */   "PERMISSION_EXTRACURRICULAR_ATTENDANCE_UPLOAD": function() { return /* binding */ PERMISSION_EXTRACURRICULAR_ATTENDANCE_UPLOAD; },
/* harmony export */   "PERMISSION_OPEN_REPORT_CARD_PARENT": function() { return /* binding */ PERMISSION_OPEN_REPORT_CARD_PARENT; },
/* harmony export */   "PERMISSION_OTHER_FEE_CATEGORY_ADD": function() { return /* binding */ PERMISSION_OTHER_FEE_CATEGORY_ADD; },
/* harmony export */   "PERMISSION_OTHER_FEE_CATEGORY_DELETE": function() { return /* binding */ PERMISSION_OTHER_FEE_CATEGORY_DELETE; },
/* harmony export */   "PERMISSION_OTHER_FEE_CATEGORY_EDIT": function() { return /* binding */ PERMISSION_OTHER_FEE_CATEGORY_EDIT; },
/* harmony export */   "PERMISSION_OTHER_FEE_DETAILS_VIEW": function() { return /* binding */ PERMISSION_OTHER_FEE_DETAILS_VIEW; },
/* harmony export */   "PERMISSION_OTHER_FEE_SETTING": function() { return /* binding */ PERMISSION_OTHER_FEE_SETTING; },
/* harmony export */   "PERMISSION_PATHWAY_ADD": function() { return /* binding */ PERMISSION_PATHWAY_ADD; },
/* harmony export */   "PERMISSION_PATHWAY_EDIT": function() { return /* binding */ PERMISSION_PATHWAY_EDIT; },
/* harmony export */   "PERMISSION_PATHWAY_MAPPING_ADD": function() { return /* binding */ PERMISSION_PATHWAY_MAPPING_ADD; },
/* harmony export */   "PERMISSION_PATHWAY_MAPPING_EDIT": function() { return /* binding */ PERMISSION_PATHWAY_MAPPING_EDIT; },
/* harmony export */   "PERMISSION_PATHWAY_MAPPING_REMOVE": function() { return /* binding */ PERMISSION_PATHWAY_MAPPING_REMOVE; },
/* harmony export */   "PERMISSION_PATHWAY_MAPPING_VIEW": function() { return /* binding */ PERMISSION_PATHWAY_MAPPING_VIEW; },
/* harmony export */   "PERMISSION_PATHWAY_REMOVE": function() { return /* binding */ PERMISSION_PATHWAY_REMOVE; },
/* harmony export */   "PERMISSION_PATHWAY_VIEW": function() { return /* binding */ PERMISSION_PATHWAY_VIEW; },
/* harmony export */   "PERMISSION_PERIOD_ADD": function() { return /* binding */ PERMISSION_PERIOD_ADD; },
/* harmony export */   "PERMISSION_PERIOD_EDIT": function() { return /* binding */ PERMISSION_PERIOD_EDIT; },
/* harmony export */   "PERMISSION_PERIOD_REMOVE": function() { return /* binding */ PERMISSION_PERIOD_REMOVE; },
/* harmony export */   "PERMISSION_PERIOD_SETUP_ADD": function() { return /* binding */ PERMISSION_PERIOD_SETUP_ADD; },
/* harmony export */   "PERMISSION_PERIOD_SETUP_DELETE": function() { return /* binding */ PERMISSION_PERIOD_SETUP_DELETE; },
/* harmony export */   "PERMISSION_PERIOD_SETUP_EDIT": function() { return /* binding */ PERMISSION_PERIOD_SETUP_EDIT; },
/* harmony export */   "PERMISSION_PERIOD_SETUP_VIEW": function() { return /* binding */ PERMISSION_PERIOD_SETUP_VIEW; },
/* harmony export */   "PERMISSION_PERIOD_VIEW": function() { return /* binding */ PERMISSION_PERIOD_VIEW; },
/* harmony export */   "PERMISSION_PERSONNEL_DATA_ACHIEVEMENT_ADD": function() { return /* binding */ PERMISSION_PERSONNEL_DATA_ACHIEVEMENT_ADD; },
/* harmony export */   "PERMISSION_PERSONNEL_DATA_ACHIEVEMENT_EDIT": function() { return /* binding */ PERMISSION_PERSONNEL_DATA_ACHIEVEMENT_EDIT; },
/* harmony export */   "PERMISSION_PERSONNEL_DATA_ACHIEVEMENT_VIEW": function() { return /* binding */ PERMISSION_PERSONNEL_DATA_ACHIEVEMENT_VIEW; },
/* harmony export */   "PERMISSION_PERSONNEL_DATA_DIGITAL_SIGNATURE_VIEW": function() { return /* binding */ PERMISSION_PERSONNEL_DATA_DIGITAL_SIGNATURE_VIEW; },
/* harmony export */   "PERMISSION_PERSONNEL_DATA_EDUCATION_ADD": function() { return /* binding */ PERMISSION_PERSONNEL_DATA_EDUCATION_ADD; },
/* harmony export */   "PERMISSION_PERSONNEL_DATA_EDUCATION_EDIT": function() { return /* binding */ PERMISSION_PERSONNEL_DATA_EDUCATION_EDIT; },
/* harmony export */   "PERMISSION_PERSONNEL_DATA_EDUCATION_VIEW": function() { return /* binding */ PERMISSION_PERSONNEL_DATA_EDUCATION_VIEW; },
/* harmony export */   "PERMISSION_PERSONNEL_DATA_EMPLOYMENT_ADD": function() { return /* binding */ PERMISSION_PERSONNEL_DATA_EMPLOYMENT_ADD; },
/* harmony export */   "PERMISSION_PERSONNEL_DATA_EMPLOYMENT_EDIT": function() { return /* binding */ PERMISSION_PERSONNEL_DATA_EMPLOYMENT_EDIT; },
/* harmony export */   "PERMISSION_PERSONNEL_DATA_EMPLOYMENT_VIEW": function() { return /* binding */ PERMISSION_PERSONNEL_DATA_EMPLOYMENT_VIEW; },
/* harmony export */   "PERMISSION_PERSONNEL_DATA_INFORMATION_EDIT": function() { return /* binding */ PERMISSION_PERSONNEL_DATA_INFORMATION_EDIT; },
/* harmony export */   "PERMISSION_PERSONNEL_DATA_INFORMATION_VIEW": function() { return /* binding */ PERMISSION_PERSONNEL_DATA_INFORMATION_VIEW; },
/* harmony export */   "PERMISSION_PERSONNEL_DATA_SKILL_ADD": function() { return /* binding */ PERMISSION_PERSONNEL_DATA_SKILL_ADD; },
/* harmony export */   "PERMISSION_PERSONNEL_DATA_SKILL_EDIT": function() { return /* binding */ PERMISSION_PERSONNEL_DATA_SKILL_EDIT; },
/* harmony export */   "PERMISSION_PERSONNEL_DATA_SKILL_VIEW": function() { return /* binding */ PERMISSION_PERSONNEL_DATA_SKILL_VIEW; },
/* harmony export */   "PERMISSION_PERSONNEL_DATA_WORKING_EXPERIENCE_ADD": function() { return /* binding */ PERMISSION_PERSONNEL_DATA_WORKING_EXPERIENCE_ADD; },
/* harmony export */   "PERMISSION_PERSONNEL_DATA_WORKING_EXPERIENCE_EDIT": function() { return /* binding */ PERMISSION_PERSONNEL_DATA_WORKING_EXPERIENCE_EDIT; },
/* harmony export */   "PERMISSION_PERSONNEL_DATA_WORKING_EXPERIENCE_VIEW": function() { return /* binding */ PERMISSION_PERSONNEL_DATA_WORKING_EXPERIENCE_VIEW; },
/* harmony export */   "PERMISSION_PERSONNEL_MY_PROFILE_ACHIEVEMENT_ADD": function() { return /* binding */ PERMISSION_PERSONNEL_MY_PROFILE_ACHIEVEMENT_ADD; },
/* harmony export */   "PERMISSION_PERSONNEL_MY_PROFILE_ACHIEVEMENT_EDIT": function() { return /* binding */ PERMISSION_PERSONNEL_MY_PROFILE_ACHIEVEMENT_EDIT; },
/* harmony export */   "PERMISSION_PERSONNEL_MY_PROFILE_ACHIEVEMENT_VIEW": function() { return /* binding */ PERMISSION_PERSONNEL_MY_PROFILE_ACHIEVEMENT_VIEW; },
/* harmony export */   "PERMISSION_PERSONNEL_MY_PROFILE_DIGITAL_SIGNATURE_VIEW": function() { return /* binding */ PERMISSION_PERSONNEL_MY_PROFILE_DIGITAL_SIGNATURE_VIEW; },
/* harmony export */   "PERMISSION_PERSONNEL_MY_PROFILE_EDUCATION_ADD": function() { return /* binding */ PERMISSION_PERSONNEL_MY_PROFILE_EDUCATION_ADD; },
/* harmony export */   "PERMISSION_PERSONNEL_MY_PROFILE_EDUCATION_EDIT": function() { return /* binding */ PERMISSION_PERSONNEL_MY_PROFILE_EDUCATION_EDIT; },
/* harmony export */   "PERMISSION_PERSONNEL_MY_PROFILE_EDUCATION_VIEW": function() { return /* binding */ PERMISSION_PERSONNEL_MY_PROFILE_EDUCATION_VIEW; },
/* harmony export */   "PERMISSION_PERSONNEL_MY_PROFILE_EMPLOYMENT_ADD": function() { return /* binding */ PERMISSION_PERSONNEL_MY_PROFILE_EMPLOYMENT_ADD; },
/* harmony export */   "PERMISSION_PERSONNEL_MY_PROFILE_EMPLOYMENT_EDIT": function() { return /* binding */ PERMISSION_PERSONNEL_MY_PROFILE_EMPLOYMENT_EDIT; },
/* harmony export */   "PERMISSION_PERSONNEL_MY_PROFILE_EMPLOYMENT_VIEW": function() { return /* binding */ PERMISSION_PERSONNEL_MY_PROFILE_EMPLOYMENT_VIEW; },
/* harmony export */   "PERMISSION_PERSONNEL_MY_PROFILE_INFORMATION_EDIT": function() { return /* binding */ PERMISSION_PERSONNEL_MY_PROFILE_INFORMATION_EDIT; },
/* harmony export */   "PERMISSION_PERSONNEL_MY_PROFILE_INFORMATION_VIEW": function() { return /* binding */ PERMISSION_PERSONNEL_MY_PROFILE_INFORMATION_VIEW; },
/* harmony export */   "PERMISSION_PERSONNEL_MY_PROFILE_SKILL_ADD": function() { return /* binding */ PERMISSION_PERSONNEL_MY_PROFILE_SKILL_ADD; },
/* harmony export */   "PERMISSION_PERSONNEL_MY_PROFILE_SKILL_EDIT": function() { return /* binding */ PERMISSION_PERSONNEL_MY_PROFILE_SKILL_EDIT; },
/* harmony export */   "PERMISSION_PERSONNEL_MY_PROFILE_SKILL_VIEW": function() { return /* binding */ PERMISSION_PERSONNEL_MY_PROFILE_SKILL_VIEW; },
/* harmony export */   "PERMISSION_PERSONNEL_MY_PROFILE_WORKING_EXPERIENCE_ADD": function() { return /* binding */ PERMISSION_PERSONNEL_MY_PROFILE_WORKING_EXPERIENCE_ADD; },
/* harmony export */   "PERMISSION_PERSONNEL_MY_PROFILE_WORKING_EXPERIENCE_EDIT": function() { return /* binding */ PERMISSION_PERSONNEL_MY_PROFILE_WORKING_EXPERIENCE_EDIT; },
/* harmony export */   "PERMISSION_PERSONNEL_MY_PROFILE_WORKING_EXPERIENCE_VIEW": function() { return /* binding */ PERMISSION_PERSONNEL_MY_PROFILE_WORKING_EXPERIENCE_VIEW; },
/* harmony export */   "PERMISSION_PERSONNEL_ADD": function() { return /* binding */ PERMISSION_PERSONNEL_ADD; },
/* harmony export */   "PERMISSION_PERSONNEL_LIST_VIEW": function() { return /* binding */ PERMISSION_PERSONNEL_LIST_VIEW; },
/* harmony export */   "PERMISSION_POLICIES_VIEW": function() { return /* binding */ PERMISSION_POLICIES_VIEW; },
/* harmony export */   "PERMISSION_PORTFOLIO_ADD": function() { return /* binding */ PERMISSION_PORTFOLIO_ADD; },
/* harmony export */   "PERMISSION_PORTFOLIO_DELETE": function() { return /* binding */ PERMISSION_PORTFOLIO_DELETE; },
/* harmony export */   "PERMISSION_PORTFOLIO_EDIT": function() { return /* binding */ PERMISSION_PORTFOLIO_EDIT; },
/* harmony export */   "PERMISSION_PORTFOLIO_PARENT_VIEW": function() { return /* binding */ PERMISSION_PORTFOLIO_PARENT_VIEW; },
/* harmony export */   "PERMISSION_PORTFOLIO_VIEW": function() { return /* binding */ PERMISSION_PORTFOLIO_VIEW; },
/* harmony export */   "PERMISSION_PRIVATE_MESSAGE_COMPOSE": function() { return /* binding */ PERMISSION_PRIVATE_MESSAGE_COMPOSE; },
/* harmony export */   "PERMISSION_PRIVATE_MESSAGE_REPLY": function() { return /* binding */ PERMISSION_PRIVATE_MESSAGE_REPLY; },
/* harmony export */   "PERMISSION_PRIVATE_MESSAGE_SUPPORT": function() { return /* binding */ PERMISSION_PRIVATE_MESSAGE_SUPPORT; },
/* harmony export */   "PERMISSION_PRIVATE_MESSAGE_VIEW": function() { return /* binding */ PERMISSION_PRIVATE_MESSAGE_VIEW; },
/* harmony export */   "PERMISSION_PROGRESS_REPORT_DETAIL": function() { return /* binding */ PERMISSION_PROGRESS_REPORT_DETAIL; },
/* harmony export */   "PERMISSION_PROGRESS_REPORT_DETAIL_REMEDIAL": function() { return /* binding */ PERMISSION_PROGRESS_REPORT_DETAIL_REMEDIAL; },
/* harmony export */   "PERMISSION_PROGRESS_REPORTS_ADD_STUDENT_COUNSELING": function() { return /* binding */ PERMISSION_PROGRESS_REPORTS_ADD_STUDENT_COUNSELING; },
/* harmony export */   "PERMISSION_PROGRESS_REPORTS_DELETE_STUDENT_COUNSELING": function() { return /* binding */ PERMISSION_PROGRESS_REPORTS_DELETE_STUDENT_COUNSELING; },
/* harmony export */   "PERMISSION_PROGRESS_REPORTS_EDIT_STUDENT_COUNSELING": function() { return /* binding */ PERMISSION_PROGRESS_REPORTS_EDIT_STUDENT_COUNSELING; },
/* harmony export */   "PERMISSION_PROGRESS_REPORT_SUMMARY_COMPONENT": function() { return /* binding */ PERMISSION_PROGRESS_REPORT_SUMMARY_COMPONENT; },
/* harmony export */   "PERMISSION_PROGRESS_REPORT_SUMMARY_SUBCOMPONENT": function() { return /* binding */ PERMISSION_PROGRESS_REPORT_SUMMARY_SUBCOMPONENT; },
/* harmony export */   "PERMISSION_PROGRESS_REPORTS_VIEW_STUDENT_COUNSELING": function() { return /* binding */ PERMISSION_PROGRESS_REPORTS_VIEW_STUDENT_COUNSELING; },
/* harmony export */   "PERMISSION_PROGRESS_REPORT_VIEW": function() { return /* binding */ PERMISSION_PROGRESS_REPORT_VIEW; },
/* harmony export */   "PERMISSION_PTC_SESSION_ADD": function() { return /* binding */ PERMISSION_PTC_SESSION_ADD; },
/* harmony export */   "PERMISSION_PTC_SESSION_DELETE": function() { return /* binding */ PERMISSION_PTC_SESSION_DELETE; },
/* harmony export */   "PERMISSION_PTC_SESSION_EDIT": function() { return /* binding */ PERMISSION_PTC_SESSION_EDIT; },
/* harmony export */   "PERMISSION_PTC_SESSION_PARENT_VIEW": function() { return /* binding */ PERMISSION_PTC_SESSION_PARENT_VIEW; },
/* harmony export */   "PERMISSION_PTC_SESSION_TEACHER_VIEW": function() { return /* binding */ PERMISSION_PTC_SESSION_TEACHER_VIEW; },
/* harmony export */   "PERMISSION_PTC_SESSION_VIEW": function() { return /* binding */ PERMISSION_PTC_SESSION_VIEW; },
/* harmony export */   "PERMISSION_PUBLISH_DATE_ADD": function() { return /* binding */ PERMISSION_PUBLISH_DATE_ADD; },
/* harmony export */   "PERMISSION_PUBLISH_DATE_DELETE": function() { return /* binding */ PERMISSION_PUBLISH_DATE_DELETE; },
/* harmony export */   "PERMISSION_PUBLISH_DATE_EDIT": function() { return /* binding */ PERMISSION_PUBLISH_DATE_EDIT; },
/* harmony export */   "PERMISSION_PUBLISH_DATE_VIEW": function() { return /* binding */ PERMISSION_PUBLISH_DATE_VIEW; },
/* harmony export */   "PERMISSION_PURCHASE_APPROVAL_EXPORT": function() { return /* binding */ PERMISSION_PURCHASE_APPROVAL_EXPORT; },
/* harmony export */   "PERMISSION_PURCHASE_APPROVAL_REJECT_APPROVE": function() { return /* binding */ PERMISSION_PURCHASE_APPROVAL_REJECT_APPROVE; },
/* harmony export */   "PERMISSION_PURCHASE_APPROVAL_VIEW": function() { return /* binding */ PERMISSION_PURCHASE_APPROVAL_VIEW; },
/* harmony export */   "PERMISSION_PURCHASE_ORDER_EXPORT": function() { return /* binding */ PERMISSION_PURCHASE_ORDER_EXPORT; },
/* harmony export */   "PERMISSION_PURCHASE_ORDER_STATUS": function() { return /* binding */ PERMISSION_PURCHASE_ORDER_STATUS; },
/* harmony export */   "PERMISSION_PURCHASE_ORDER_VIEW": function() { return /* binding */ PERMISSION_PURCHASE_ORDER_VIEW; },
/* harmony export */   "PERMISSION_PURCHASE_REQUISITION_ADD": function() { return /* binding */ PERMISSION_PURCHASE_REQUISITION_ADD; },
/* harmony export */   "PERMISSION_PURCHASE_REQUISITION_DELETE": function() { return /* binding */ PERMISSION_PURCHASE_REQUISITION_DELETE; },
/* harmony export */   "PERMISSION_PURCHASE_REQUISITION_EDIT": function() { return /* binding */ PERMISSION_PURCHASE_REQUISITION_EDIT; },
/* harmony export */   "PERMISSION_PURCHASE_REQUISITION_EXPORT": function() { return /* binding */ PERMISSION_PURCHASE_REQUISITION_EXPORT; },
/* harmony export */   "PERMISSION_PURCHASE_REQUISITION_SEND_APPROVAL": function() { return /* binding */ PERMISSION_PURCHASE_REQUISITION_SEND_APPROVAL; },
/* harmony export */   "PERMISSION_PURCHASE_REQUISITION_VIEW": function() { return /* binding */ PERMISSION_PURCHASE_REQUISITION_VIEW; },
/* harmony export */   "PERMISSION_REPORT_ADDITIONAL_CATEGORY_ADD": function() { return /* binding */ PERMISSION_REPORT_ADDITIONAL_CATEGORY_ADD; },
/* harmony export */   "PERMISSION_REPORT_ADDITIONAL_CATEGORY_DELETE": function() { return /* binding */ PERMISSION_REPORT_ADDITIONAL_CATEGORY_DELETE; },
/* harmony export */   "PERMISSION_REPORT_ADDITIONAL_CATEGORY_EDIT": function() { return /* binding */ PERMISSION_REPORT_ADDITIONAL_CATEGORY_EDIT; },
/* harmony export */   "PERMISSION_REPORT_ADDITIONAL_CATEGORY_VIEW": function() { return /* binding */ PERMISSION_REPORT_ADDITIONAL_CATEGORY_VIEW; },
/* harmony export */   "PERMISSION_REPORT_ADDITIONAL_DATA_VIEW": function() { return /* binding */ PERMISSION_REPORT_ADDITIONAL_DATA_VIEW; },
/* harmony export */   "PERMISSION_REPORT_ADDITIONAL_DETAIL_ADD": function() { return /* binding */ PERMISSION_REPORT_ADDITIONAL_DETAIL_ADD; },
/* harmony export */   "PERMISSION_REPORT_ADDITIONAL_DETAIL_DELETE": function() { return /* binding */ PERMISSION_REPORT_ADDITIONAL_DETAIL_DELETE; },
/* harmony export */   "PERMISSION_REPORT_ADDITIONAL_DETAIL_EDIT": function() { return /* binding */ PERMISSION_REPORT_ADDITIONAL_DETAIL_EDIT; },
/* harmony export */   "PERMISSION_REPORT_ADDITIONAL_DETAIL_VIEW": function() { return /* binding */ PERMISSION_REPORT_ADDITIONAL_DETAIL_VIEW; },
/* harmony export */   "PERMISSION_REPORT_CARD_SETUP_ADD": function() { return /* binding */ PERMISSION_REPORT_CARD_SETUP_ADD; },
/* harmony export */   "PERMISSION_REPORT_CARD_SETUP_VIEW": function() { return /* binding */ PERMISSION_REPORT_CARD_SETUP_VIEW; },
/* harmony export */   "PERMISSION_REPORT_CARD_VIEW": function() { return /* binding */ PERMISSION_REPORT_CARD_VIEW; },
/* harmony export */   "PERMISSION_REQUEST_LIST_EXPORT": function() { return /* binding */ PERMISSION_REQUEST_LIST_EXPORT; },
/* harmony export */   "PERMISSION_REQUEST_LIST_PURCHASE_ALL": function() { return /* binding */ PERMISSION_REQUEST_LIST_PURCHASE_ALL; },
/* harmony export */   "PERMISSION_REQUEST_LIST_PURCHASE_DELIVERED": function() { return /* binding */ PERMISSION_REQUEST_LIST_PURCHASE_DELIVERED; },
/* harmony export */   "PERMISSION_REQUEST_LIST_VIEW": function() { return /* binding */ PERMISSION_REQUEST_LIST_VIEW; },
/* harmony export */   "PERMISSION_ROLE_ADD": function() { return /* binding */ PERMISSION_ROLE_ADD; },
/* harmony export */   "PERMISSION_ROLE_EDIT": function() { return /* binding */ PERMISSION_ROLE_EDIT; },
/* harmony export */   "PERMISSION_ROLE_REMOVE": function() { return /* binding */ PERMISSION_ROLE_REMOVE; },
/* harmony export */   "PERMISSION_ROLE_TASK_ADD": function() { return /* binding */ PERMISSION_ROLE_TASK_ADD; },
/* harmony export */   "PERMISSION_ROLE_TASK_DELETE": function() { return /* binding */ PERMISSION_ROLE_TASK_DELETE; },
/* harmony export */   "PERMISSION_ROLE_TASK_EDIT": function() { return /* binding */ PERMISSION_ROLE_TASK_EDIT; },
/* harmony export */   "PERMISSION_ROLE_TASK_VIEW": function() { return /* binding */ PERMISSION_ROLE_TASK_VIEW; },
/* harmony export */   "PERMISSION_ROLE_VIEW": function() { return /* binding */ PERMISSION_ROLE_VIEW; },
/* harmony export */   "PERMISSION_RSVP_ADD": function() { return /* binding */ PERMISSION_RSVP_ADD; },
/* harmony export */   "PERMISSION_RSVP_AS_APPROVER_VIEW": function() { return /* binding */ PERMISSION_RSVP_AS_APPROVER_VIEW; },
/* harmony export */   "PERMISSION_RSVP_DELETE": function() { return /* binding */ PERMISSION_RSVP_DELETE; },
/* harmony export */   "PERMISSION_RSVP_EDIT": function() { return /* binding */ PERMISSION_RSVP_EDIT; },
/* harmony export */   "PERMISSION_RSVP_VIEW": function() { return /* binding */ PERMISSION_RSVP_VIEW; },
/* harmony export */   "PERMISSION_SCHOOL_CALENDAR_VIEW": function() { return /* binding */ PERMISSION_SCHOOL_CALENDAR_VIEW; },
/* harmony export */   "PERMISSION_SCHOOL_FEE_APPROVAL": function() { return /* binding */ PERMISSION_SCHOOL_FEE_APPROVAL; },
/* harmony export */   "PERMISSION_SCHOOL_FEE_PARENT_VIEW": function() { return /* binding */ PERMISSION_SCHOOL_FEE_PARENT_VIEW; },
/* harmony export */   "PERMISSION_SCHOOL_FEE_TRANSACTION": function() { return /* binding */ PERMISSION_SCHOOL_FEE_TRANSACTION; },
/* harmony export */   "PERMISSION_SCHOOL_INFO_VIEW": function() { return /* binding */ PERMISSION_SCHOOL_INFO_VIEW; },
/* harmony export */   "PERMISSION_SCHOOL_LEVEL_ADD": function() { return /* binding */ PERMISSION_SCHOOL_LEVEL_ADD; },
/* harmony export */   "PERMISSION_SCHOOL_LEVEL_EDIT": function() { return /* binding */ PERMISSION_SCHOOL_LEVEL_EDIT; },
/* harmony export */   "PERMISSION_SCHOOL_LEVEL_REMOVE": function() { return /* binding */ PERMISSION_SCHOOL_LEVEL_REMOVE; },
/* harmony export */   "PERMISSION_SCHOOL_LEVEL_VIEW": function() { return /* binding */ PERMISSION_SCHOOL_LEVEL_VIEW; },
/* harmony export */   "PERMISSION_SCHOOL_LOCATION_ADD": function() { return /* binding */ PERMISSION_SCHOOL_LOCATION_ADD; },
/* harmony export */   "PERMISSION_SCHOOL_LOCATION_DELETE": function() { return /* binding */ PERMISSION_SCHOOL_LOCATION_DELETE; },
/* harmony export */   "PERMISSION_SCHOOL_LOCATION_EDIT": function() { return /* binding */ PERMISSION_SCHOOL_LOCATION_EDIT; },
/* harmony export */   "PERMISSION_SCHOOL_LOCATION_VIEW": function() { return /* binding */ PERMISSION_SCHOOL_LOCATION_VIEW; },
/* harmony export */   "PERMISSION_SCHOOL_SCHEDULE_ADD": function() { return /* binding */ PERMISSION_SCHOOL_SCHEDULE_ADD; },
/* harmony export */   "PERMISSION_SCHOOL_SCHEDULE_DELETE": function() { return /* binding */ PERMISSION_SCHOOL_SCHEDULE_DELETE; },
/* harmony export */   "PERMISSION_SCHOOL_SCHEDULE_EDIT": function() { return /* binding */ PERMISSION_SCHOOL_SCHEDULE_EDIT; },
/* harmony export */   "PERMISSION_SCHOOL_SCHEDULE_VIEW": function() { return /* binding */ PERMISSION_SCHOOL_SCHEDULE_VIEW; },
/* harmony export */   "PERMISSION_SCHOOL_STORE_BOOK_ORDER": function() { return /* binding */ PERMISSION_SCHOOL_STORE_BOOK_ORDER; },
/* harmony export */   "PERMISSION_SCHOOL_STORE_BOOK_VIEW": function() { return /* binding */ PERMISSION_SCHOOL_STORE_BOOK_VIEW; },
/* harmony export */   "PERMISSION_SCHOOL_STORE_CART_CHECKOUT": function() { return /* binding */ PERMISSION_SCHOOL_STORE_CART_CHECKOUT; },
/* harmony export */   "PERMISSION_SCHOOL_STORE_CART_PAYMENT": function() { return /* binding */ PERMISSION_SCHOOL_STORE_CART_PAYMENT; },
/* harmony export */   "PERMISSION_SCHOOL_STORE_CART_VIEW": function() { return /* binding */ PERMISSION_SCHOOL_STORE_CART_VIEW; },
/* harmony export */   "PERMISSION_SCHOOL_STORE_ORDER_HISTORY_DETAIL": function() { return /* binding */ PERMISSION_SCHOOL_STORE_ORDER_HISTORY_DETAIL; },
/* harmony export */   "PERMISSION_SCHOOL_STORE_ORDER_HISTORY_VIEW": function() { return /* binding */ PERMISSION_SCHOOL_STORE_ORDER_HISTORY_VIEW; },
/* harmony export */   "PERMISSION_SCHOOL_STORE_OTHERS_ORDER": function() { return /* binding */ PERMISSION_SCHOOL_STORE_OTHERS_ORDER; },
/* harmony export */   "PERMISSION_SCHOOL_STORE_OTHERS_VIEW": function() { return /* binding */ PERMISSION_SCHOOL_STORE_OTHERS_VIEW; },
/* harmony export */   "PERMISSION_SCHOOL_STORE_STATIONERY_ORDER": function() { return /* binding */ PERMISSION_SCHOOL_STORE_STATIONERY_ORDER; },
/* harmony export */   "PERMISSION_SCHOOL_STORE_STATIONERY_VIEW": function() { return /* binding */ PERMISSION_SCHOOL_STORE_STATIONERY_VIEW; },
/* harmony export */   "PERMISSION_SCHOOL_STORE_UNIFORM_ORDER": function() { return /* binding */ PERMISSION_SCHOOL_STORE_UNIFORM_ORDER; },
/* harmony export */   "PERMISSION_SCHOOL_STORE_UNIFORM_VIEW": function() { return /* binding */ PERMISSION_SCHOOL_STORE_UNIFORM_VIEW; },
/* harmony export */   "PERMISSION_SCHOOL_STORE_VIEW": function() { return /* binding */ PERMISSION_SCHOOL_STORE_VIEW; },
/* harmony export */   "PERMISSION_SCORING_CHARACTER_VALUE_SCORE_INPUT": function() { return /* binding */ PERMISSION_SCORING_CHARACTER_VALUE_SCORE_INPUT; },
/* harmony export */   "PERMISSION_SCORING_ELECTIVES_SCORE_INPUT": function() { return /* binding */ PERMISSION_SCORING_ELECTIVES_SCORE_INPUT; },
/* harmony export */   "PERMISSION_SCORING_MASTER_PREDICATE_VIEW": function() { return /* binding */ PERMISSION_SCORING_MASTER_PREDICATE_VIEW; },
/* harmony export */   "PERMISSION_SCORING_MERIT_DEMERIT_CATEGORY_VIEW": function() { return /* binding */ PERMISSION_SCORING_MERIT_DEMERIT_CATEGORY_VIEW; },
/* harmony export */   "PERMISSION_SCORING_MERIT_DEMERIT_CATEGORY_ADD": function() { return /* binding */ PERMISSION_SCORING_MERIT_DEMERIT_CATEGORY_ADD; },
/* harmony export */   "PERMISSION_SCORING_MERIT_DEMERIT_CATEGORY_EDIT": function() { return /* binding */ PERMISSION_SCORING_MERIT_DEMERIT_CATEGORY_EDIT; },
/* harmony export */   "PERMISSION_SCORING_MERIT_DEMERIT_CATEGORY_ADD_EXISTING": function() { return /* binding */ PERMISSION_SCORING_MERIT_DEMERIT_CATEGORY_ADD_EXISTING; },
/* harmony export */   "PERMISSION_SCORING_MERIT_DEMERIT_CATEGORY_DELETE": function() { return /* binding */ PERMISSION_SCORING_MERIT_DEMERIT_CATEGORY_DELETE; },
/* harmony export */   "PERMISSION_SCORING_MERIT_DEMERIT_VIEW": function() { return /* binding */ PERMISSION_SCORING_MERIT_DEMERIT_VIEW; },
/* harmony export */   "PERMISSION_SCORING_OVERRIDE_SCORE_APPROVAL_VIEW": function() { return /* binding */ PERMISSION_SCORING_OVERRIDE_SCORE_APPROVAL_VIEW; },
/* harmony export */   "PERMISSION_SCORING_OVERRIDE_SCORE_VIEW": function() { return /* binding */ PERMISSION_SCORING_OVERRIDE_SCORE_VIEW; },
/* harmony export */   "PERMISSION_SCORING_SETTING": function() { return /* binding */ PERMISSION_SCORING_SETTING; },
/* harmony export */   "PERMISSION_SCORING_STUDENT_DAILY_OBSERVATION_EDIT": function() { return /* binding */ PERMISSION_SCORING_STUDENT_DAILY_OBSERVATION_EDIT; },
/* harmony export */   "PERMISSION_SCORING_STUDENT_DAILY_OBSERVATION_INPUT": function() { return /* binding */ PERMISSION_SCORING_STUDENT_DAILY_OBSERVATION_INPUT; },
/* harmony export */   "PERMISSION_SCORING_STUDENT_DAILY_OBSERVATION_VIEW": function() { return /* binding */ PERMISSION_SCORING_STUDENT_DAILY_OBSERVATION_VIEW; },
/* harmony export */   "PERMISSION_SCORING_STUDENT_SCORE_APPROVAL": function() { return /* binding */ PERMISSION_SCORING_STUDENT_SCORE_APPROVAL; },
/* harmony export */   "PERMISSION_SCORING_STUDENT_SCORE_EDIT_COMPETENCIES": function() { return /* binding */ PERMISSION_SCORING_STUDENT_SCORE_EDIT_COMPETENCIES; },
/* harmony export */   "PERMISSION_SCORING_STUDENT_SCORE_EDIT_COMPETENCIES_DESCRIPTION": function() { return /* binding */ PERMISSION_SCORING_STUDENT_SCORE_EDIT_COMPETENCIES_DESCRIPTION; },
/* harmony export */   "PERMISSION_SCORING_STUDENT_SCORE_EDIT_COMPETENCIES_WEIGHT": function() { return /* binding */ PERMISSION_SCORING_STUDENT_SCORE_EDIT_COMPETENCIES_WEIGHT; },
/* harmony export */   "PERMISSION_SCORING_STUDENT_SCORE_EXCLUDE_SCORE": function() { return /* binding */ PERMISSION_SCORING_STUDENT_SCORE_EXCLUDE_SCORE; },
/* harmony export */   "PERMISSION_SCORING_STUDENT_SCORE_EXPORT_EXCEL": function() { return /* binding */ PERMISSION_SCORING_STUDENT_SCORE_EXPORT_EXCEL; },
/* harmony export */   "PERMISSION_SCORING_STUDENT_SCORE_INPUT": function() { return /* binding */ PERMISSION_SCORING_STUDENT_SCORE_INPUT; },
/* harmony export */   "PERMISSION_SCORING_STUDENT_SCORE_INPUT_ALL": function() { return /* binding */ PERMISSION_SCORING_STUDENT_SCORE_INPUT_ALL; },
/* harmony export */   "PERMISSION_SCORING_STUDENT_SCORE_OVERRIDE_DEADLINE": function() { return /* binding */ PERMISSION_SCORING_STUDENT_SCORE_OVERRIDE_DEADLINE; },
/* harmony export */   "PERMISSION_SCORING_STUDENT_SCORE_UPLOAD": function() { return /* binding */ PERMISSION_SCORING_STUDENT_SCORE_UPLOAD; },
/* harmony export */   "PERMISSION_SCORING_STUDENT_SCORE_VIEW": function() { return /* binding */ PERMISSION_SCORING_STUDENT_SCORE_VIEW; },
/* harmony export */   "PERMISSION_SCORING_TEACHER_COMMENT_BY_COMPETENCIES_VIEW": function() { return /* binding */ PERMISSION_SCORING_TEACHER_COMMENT_BY_COMPETENCIES_VIEW; },
/* harmony export */   "PERMISSION_SCORING_TEACHER_COMMENT_BY_STUDENT_VIEW": function() { return /* binding */ PERMISSION_SCORING_TEACHER_COMMENT_BY_STUDENT_VIEW; },
/* harmony export */   "PERMISSION_SCORING_TEACHER_COMMENT_BY_SUBJECT_VIEW": function() { return /* binding */ PERMISSION_SCORING_TEACHER_COMMENT_BY_SUBJECT_VIEW; },
/* harmony export */   "PERMISSION_SCORING_TEACHER_COMMENT_EDIT": function() { return /* binding */ PERMISSION_SCORING_TEACHER_COMMENT_EDIT; },
/* harmony export */   "PERMISSION_SCORING_TEACHER_COMMENT_INPUT": function() { return /* binding */ PERMISSION_SCORING_TEACHER_COMMENT_INPUT; },
/* harmony export */   "PERMISSION_SCORING_TEACHER_COMMENT_VIEW": function() { return /* binding */ PERMISSION_SCORING_TEACHER_COMMENT_VIEW; },
/* harmony export */   "PERMISSION_SESSION_ADD": function() { return /* binding */ PERMISSION_SESSION_ADD; },
/* harmony export */   "PERMISSION_SESSION_ADD_EXISTING": function() { return /* binding */ PERMISSION_SESSION_ADD_EXISTING; },
/* harmony export */   "PERMISSION_SESSION_DELETE": function() { return /* binding */ PERMISSION_SESSION_DELETE; },
/* harmony export */   "PERMISSION_SESSION_EDIT": function() { return /* binding */ PERMISSION_SESSION_EDIT; },
/* harmony export */   "PERMISSION_SESSION_VIEW": function() { return /* binding */ PERMISSION_SESSION_VIEW; },
/* harmony export */   "PERMISSION_SETTING_SCHOOL_FEE": function() { return /* binding */ PERMISSION_SETTING_SCHOOL_FEE; },
/* harmony export */   "PERMISSION_SPECIAL_SUBJECT_ALLOCATION_ADD": function() { return /* binding */ PERMISSION_SPECIAL_SUBJECT_ALLOCATION_ADD; },
/* harmony export */   "PERMISSION_SPECIAL_SUBJECT_ALLOCATION_DELETE": function() { return /* binding */ PERMISSION_SPECIAL_SUBJECT_ALLOCATION_DELETE; },
/* harmony export */   "PERMISSION_SPECIAL_SUBJECT_ALLOCATION_EDIT": function() { return /* binding */ PERMISSION_SPECIAL_SUBJECT_ALLOCATION_EDIT; },
/* harmony export */   "PERMISSION_SPECIAL_SUBJECT_ALLOCATION_VIEW": function() { return /* binding */ PERMISSION_SPECIAL_SUBJECT_ALLOCATION_VIEW; },
/* harmony export */   "PERMISSION_STUDENT_ACHIEVEMENT_ADD": function() { return /* binding */ PERMISSION_STUDENT_ACHIEVEMENT_ADD; },
/* harmony export */   "PERMISSION_STUDENT_ACHIEVEMENT_DELETE": function() { return /* binding */ PERMISSION_STUDENT_ACHIEVEMENT_DELETE; },
/* harmony export */   "PERMISSION_STUDENT_ACHIEVEMENT_EDIT": function() { return /* binding */ PERMISSION_STUDENT_ACHIEVEMENT_EDIT; },
/* harmony export */   "PERMISSION_STUDENT_ACHIEVEMENT_VIEW": function() { return /* binding */ PERMISSION_STUDENT_ACHIEVEMENT_VIEW; },
/* harmony export */   "PERMISSION_STUDENT_ADD": function() { return /* binding */ PERMISSION_STUDENT_ADD; },
/* harmony export */   "PERMISSION_STUDENT_ADDITIONAL_DATA_VIEW": function() { return /* binding */ PERMISSION_STUDENT_ADDITIONAL_DATA_VIEW; },
/* harmony export */   "PERMISSION_STUDENT_ATTENDANCE_VIEW": function() { return /* binding */ PERMISSION_STUDENT_ATTENDANCE_VIEW; },
/* harmony export */   "PERMISSION_STUDENT_CALENDAR_VIEW": function() { return /* binding */ PERMISSION_STUDENT_CALENDAR_VIEW; },
/* harmony export */   "PERMISSION_STUDENT_DATA_ACADEMIC_HISTORY_VIEW": function() { return /* binding */ PERMISSION_STUDENT_DATA_ACADEMIC_HISTORY_VIEW; },
/* harmony export */   "PERMISSION_STUDENT_DATA_ACHIEVEMENT_VIEW": function() { return /* binding */ PERMISSION_STUDENT_DATA_ACHIEVEMENT_VIEW; },
/* harmony export */   "PERMISSION_STUDENT_DATA_ADDITIONAL_DATA_VIEW": function() { return /* binding */ PERMISSION_STUDENT_DATA_ADDITIONAL_DATA_VIEW; },
/* harmony export */   "PERMISSION_STUDENT_DATA_MEDICAL_RECORD_ADD": function() { return /* binding */ PERMISSION_STUDENT_DATA_MEDICAL_RECORD_ADD; },
/* harmony export */   "PERMISSION_STUDENT_DATA_MEDICAL_RECORD_EDIT": function() { return /* binding */ PERMISSION_STUDENT_DATA_MEDICAL_RECORD_EDIT; },
/* harmony export */   "PERMISSION_STUDENT_DATA_MEDICAL_RECORD_VIEW": function() { return /* binding */ PERMISSION_STUDENT_DATA_MEDICAL_RECORD_VIEW; },
/* harmony export */   "PERMISSION_STUDENT_DATA_PARTICULARS_ADD": function() { return /* binding */ PERMISSION_STUDENT_DATA_PARTICULARS_ADD; },
/* harmony export */   "PERMISSION_STUDENT_DATA_PARTICULARS_EDIT": function() { return /* binding */ PERMISSION_STUDENT_DATA_PARTICULARS_EDIT; },
/* harmony export */   "PERMISSION_STUDENT_DATA_PARTICULARS_VIEW": function() { return /* binding */ PERMISSION_STUDENT_DATA_PARTICULARS_VIEW; },
/* harmony export */   "PERMISSION_STUDENT_DATA_PROFILE_VIEW": function() { return /* binding */ PERMISSION_STUDENT_DATA_PROFILE_VIEW; },
/* harmony export */   "PERMISSION_STUDENT_DATA_UPLOAD_STUDENT_DATA": function() { return /* binding */ PERMISSION_STUDENT_DATA_UPLOAD_STUDENT_DATA; },
/* harmony export */   "PERMISSION_STUDENT_EDIT": function() { return /* binding */ PERMISSION_STUDENT_EDIT; },
/* harmony export */   "PERMISSION_STUDENT_LIST_VIEW": function() { return /* binding */ PERMISSION_STUDENT_LIST_VIEW; },
/* harmony export */   "PERMISSION_STUDENT_BLOCK": function() { return /* binding */ PERMISSION_STUDENT_BLOCK; },
/* harmony export */   "PERMISSION_STUDENT_MEDICAL_RECORD_VIEW": function() { return /* binding */ PERMISSION_STUDENT_MEDICAL_RECORD_VIEW; },
/* harmony export */   "PERMISSION_STUDENT_MY_PROFILE_ADDITIONAL_DATA_VIEW": function() { return /* binding */ PERMISSION_STUDENT_MY_PROFILE_ADDITIONAL_DATA_VIEW; },
/* harmony export */   "PERMISSION_STUDENT_MY_PROFILE_DATA_ACADEMIC_HISTORY_VIEW": function() { return /* binding */ PERMISSION_STUDENT_MY_PROFILE_DATA_ACADEMIC_HISTORY_VIEW; },
/* harmony export */   "PERMISSION_STUDENT_MY_PROFILE_DATA_ACHIEVEMENT_VIEW": function() { return /* binding */ PERMISSION_STUDENT_MY_PROFILE_DATA_ACHIEVEMENT_VIEW; },
/* harmony export */   "PERMISSION_STUDENT_MY_PROFILE_DATA_MEDICAL_RECORD_VIEW": function() { return /* binding */ PERMISSION_STUDENT_MY_PROFILE_DATA_MEDICAL_RECORD_VIEW; },
/* harmony export */   "PERMISSION_STUDENT_MY_PROFILE_DATA_PARTICULARS_VIEW": function() { return /* binding */ PERMISSION_STUDENT_MY_PROFILE_DATA_PARTICULARS_VIEW; },
/* harmony export */   "PERMISSION_STUDENT_MY_PROFILE_DATA_PROFILE_VIEW": function() { return /* binding */ PERMISSION_STUDENT_MY_PROFILE_DATA_PROFILE_VIEW; },
/* harmony export */   "PERMISSION_STUDENT_MY_PROFILE_MEDICAL_RECORD_EDIT": function() { return /* binding */ PERMISSION_STUDENT_MY_PROFILE_MEDICAL_RECORD_EDIT; },
/* harmony export */   "PERMISSION_STUDENT_MY_PROFILE_PARTICULARS_ADD": function() { return /* binding */ PERMISSION_STUDENT_MY_PROFILE_PARTICULARS_ADD; },
/* harmony export */   "PERMISSION_STUDENT_MY_PROFILE_PARTICULARS_EDIT": function() { return /* binding */ PERMISSION_STUDENT_MY_PROFILE_PARTICULARS_EDIT; },
/* harmony export */   "PERMISSION_STUDENT_MY_PROFILE_VIEW": function() { return /* binding */ PERMISSION_STUDENT_MY_PROFILE_VIEW; },
/* harmony export */   "PERMISSION_STUDENT_MY_VIEW": function() { return /* binding */ PERMISSION_STUDENT_MY_VIEW; },
/* harmony export */   "PERMISSION_STUDENT_ORGANIZATION_HISTORY_ADD": function() { return /* binding */ PERMISSION_STUDENT_ORGANIZATION_HISTORY_ADD; },
/* harmony export */   "PERMISSION_STUDENT_ORGANIZATION_HISTORY_DELETE": function() { return /* binding */ PERMISSION_STUDENT_ORGANIZATION_HISTORY_DELETE; },
/* harmony export */   "PERMISSION_STUDENT_ORGANIZATION_HISTORY_VIEW": function() { return /* binding */ PERMISSION_STUDENT_ORGANIZATION_HISTORY_VIEW; },
/* harmony export */   "PERMISSION_STUDENT_ORGANIZATION_HISTORY_EDIT": function() { return /* binding */ PERMISSION_STUDENT_ORGANIZATION_HISTORY_EDIT; },
/* harmony export */   "PERMISSION_STUDENT_ORGANIZATION_VIEW": function() { return /* binding */ PERMISSION_STUDENT_ORGANIZATION_VIEW; },
/* harmony export */   "PERMISSION_STUDENT_OTHERS_DATA_VIEW": function() { return /* binding */ PERMISSION_STUDENT_OTHERS_DATA_VIEW; },
/* harmony export */   "PERMISSION_STUDENT_PROFILE_VIEW": function() { return /* binding */ PERMISSION_STUDENT_PROFILE_VIEW; },
/* harmony export */   "PERMISSION_STUDENT_TIMETABLE_VIEW": function() { return /* binding */ PERMISSION_STUDENT_TIMETABLE_VIEW; },
/* harmony export */   "PERMISSION_STUDENT_VIEW": function() { return /* binding */ PERMISSION_STUDENT_VIEW; },
/* harmony export */   "PERMISSION_SUBJECT_ADD": function() { return /* binding */ PERMISSION_SUBJECT_ADD; },
/* harmony export */   "PERMISSION_SUBJECT_ADD_EXISTING": function() { return /* binding */ PERMISSION_SUBJECT_ADD_EXISTING; },
/* harmony export */   "PERMISSION_SUBJECT_DELETE": function() { return /* binding */ PERMISSION_SUBJECT_DELETE; },
/* harmony export */   "PERMISSION_SUBJECT_EDIT": function() { return /* binding */ PERMISSION_SUBJECT_EDIT; },
/* harmony export */   "PERMISSION_SUBJECT_VIEW": function() { return /* binding */ PERMISSION_SUBJECT_VIEW; },
/* harmony export */   "PERMISSION_SURVEY_ADD": function() { return /* binding */ PERMISSION_SURVEY_ADD; },
/* harmony export */   "PERMISSION_SURVEY_DELETE": function() { return /* binding */ PERMISSION_SURVEY_DELETE; },
/* harmony export */   "PERMISSION_SURVEY_EDIT": function() { return /* binding */ PERMISSION_SURVEY_EDIT; },
/* harmony export */   "PERMISSION_SURVEY_VIEW": function() { return /* binding */ PERMISSION_SURVEY_VIEW; },
/* harmony export */   "PERMISSION_TEACHER_ADD": function() { return /* binding */ PERMISSION_TEACHER_ADD; },
/* harmony export */   "PERMISSION_TEACHER_ATTENDANCE_INPUT": function() { return /* binding */ PERMISSION_TEACHER_ATTENDANCE_INPUT; },
/* harmony export */   "PERMISSION_TEACHER_ATTENDANCE_VIEW": function() { return /* binding */ PERMISSION_TEACHER_ATTENDANCE_VIEW; },
/* harmony export */   "PERMISSION_TEACHER_COMMENT_VIEW_ALL": function() { return /* binding */ PERMISSION_TEACHER_COMMENT_VIEW_ALL; },
/* harmony export */   "PERMISSION_TEACHER_DELETE": function() { return /* binding */ PERMISSION_TEACHER_DELETE; },
/* harmony export */   "PERMISSION_TEACHER_EDIT": function() { return /* binding */ PERMISSION_TEACHER_EDIT; },
/* harmony export */   "PERMISSION_TEACHER_MY_PROFILE_VIEW": function() { return /* binding */ PERMISSION_TEACHER_MY_PROFILE_VIEW; },
/* harmony export */   "PERMISSION_TEACHER_PROFILE_VIEW": function() { return /* binding */ PERMISSION_TEACHER_PROFILE_VIEW; },
/* harmony export */   "PERMISSION_TEACHER_SUBJECT_ADD": function() { return /* binding */ PERMISSION_TEACHER_SUBJECT_ADD; },
/* harmony export */   "PERMISSION_TEACHER_SUBJECT_DELETE": function() { return /* binding */ PERMISSION_TEACHER_SUBJECT_DELETE; },
/* harmony export */   "PERMISSION_TEACHER_SUBJECT_EDIT": function() { return /* binding */ PERMISSION_TEACHER_SUBJECT_EDIT; },
/* harmony export */   "PERMISSION_TEACHER_SUBJECT_VIEW": function() { return /* binding */ PERMISSION_TEACHER_SUBJECT_VIEW; },
/* harmony export */   "PERMISSION_TEACHER_TIMETABLE_VIEW": function() { return /* binding */ PERMISSION_TEACHER_TIMETABLE_VIEW; },
/* harmony export */   "PERMISSION_TEACHER_VIEW": function() { return /* binding */ PERMISSION_TEACHER_VIEW; },
/* harmony export */   "PERMISSION_TRIGGER_VIEW": function() { return /* binding */ PERMISSION_TRIGGER_VIEW; },
/* harmony export */   "PERMISSION_USER_ADD": function() { return /* binding */ PERMISSION_USER_ADD; },
/* harmony export */   "PERMISSION_USER_CHANGE_PASSWORD": function() { return /* binding */ PERMISSION_USER_CHANGE_PASSWORD; },
/* harmony export */   "PERMISSION_USER_EDIT": function() { return /* binding */ PERMISSION_USER_EDIT; },
/* harmony export */   "PERMISSION_USER_MANAGE_ROLE": function() { return /* binding */ PERMISSION_USER_MANAGE_ROLE; },
/* harmony export */   "PERMISSION_USER_REMOVE": function() { return /* binding */ PERMISSION_USER_REMOVE; },
/* harmony export */   "PERMISSION_USER_RESET_PASSWORD": function() { return /* binding */ PERMISSION_USER_RESET_PASSWORD; },
/* harmony export */   "PERMISSION_USER_ROLE_ADD": function() { return /* binding */ PERMISSION_USER_ROLE_ADD; },
/* harmony export */   "PERMISSION_USER_ROLE_DELETE": function() { return /* binding */ PERMISSION_USER_ROLE_DELETE; },
/* harmony export */   "PERMISSION_USER_ROLE_EDIT": function() { return /* binding */ PERMISSION_USER_ROLE_EDIT; },
/* harmony export */   "PERMISSION_USER_ROLE_VIEW": function() { return /* binding */ PERMISSION_USER_ROLE_VIEW; },
/* harmony export */   "PERMISSION_USER_VIEW": function() { return /* binding */ PERMISSION_USER_VIEW; },
/* harmony export */   "PERMISSION_VIEW_LEGGER_LEVEL_0": function() { return /* binding */ PERMISSION_VIEW_LEGGER_LEVEL_0; },
/* harmony export */   "PERMISSION_VIEW_LEGGER_LEVEL_1": function() { return /* binding */ PERMISSION_VIEW_LEGGER_LEVEL_1; },
/* harmony export */   "PERMISSION_VIEW_LEGGER_LEVEL_2": function() { return /* binding */ PERMISSION_VIEW_LEGGER_LEVEL_2; },
/* harmony export */   "PERMISSION_VIEW_LEGGER_LEVEL_3": function() { return /* binding */ PERMISSION_VIEW_LEGGER_LEVEL_3; },
/* harmony export */   "PERMISSION_VIEW_LEGGER_LEVEL_4": function() { return /* binding */ PERMISSION_VIEW_LEGGER_LEVEL_4; },
/* harmony export */   "PERMISSION_VIEW_LEGGER_TOGGLE_RANK_BY": function() { return /* binding */ PERMISSION_VIEW_LEGGER_TOGGLE_RANK_BY; },
/* harmony export */   "PERMISSION_YEAR_LEVEL_ADD": function() { return /* binding */ PERMISSION_YEAR_LEVEL_ADD; },
/* harmony export */   "PERMISSION_YEAR_LEVEL_EDIT": function() { return /* binding */ PERMISSION_YEAR_LEVEL_EDIT; },
/* harmony export */   "PERMISSION_YEAR_LEVEL_MAPPING_ADD": function() { return /* binding */ PERMISSION_YEAR_LEVEL_MAPPING_ADD; },
/* harmony export */   "PERMISSION_YEAR_LEVEL_MAPPING_EDIT": function() { return /* binding */ PERMISSION_YEAR_LEVEL_MAPPING_EDIT; },
/* harmony export */   "PERMISSION_YEAR_LEVEL_MAPPING_REMOVE": function() { return /* binding */ PERMISSION_YEAR_LEVEL_MAPPING_REMOVE; },
/* harmony export */   "PERMISSION_YEAR_LEVEL_MAPPING_VIEW": function() { return /* binding */ PERMISSION_YEAR_LEVEL_MAPPING_VIEW; },
/* harmony export */   "PERMISSION_YEAR_LEVEL_REMOVE": function() { return /* binding */ PERMISSION_YEAR_LEVEL_REMOVE; },
/* harmony export */   "PERMISSION_YEAR_LEVEL_VIEW": function() { return /* binding */ PERMISSION_YEAR_LEVEL_VIEW; },
/* harmony export */   "PERMISSION_YEAR_PATHWAY_ACADEMIC_ENABLED": function() { return /* binding */ PERMISSION_YEAR_PATHWAY_ACADEMIC_ENABLED; },
/* harmony export */   "PERMISSION_QUIZ_LMS_TEACHER": function() { return /* binding */ PERMISSION_QUIZ_LMS_TEACHER; },
/* harmony export */   "PERMISSION_WAITING_LIST_VIEW": function() { return /* binding */ PERMISSION_WAITING_LIST_VIEW; },
/* harmony export */   "PERMISSION_WAITING_LIST_EDIT": function() { return /* binding */ PERMISSION_WAITING_LIST_EDIT; },
/* harmony export */   "PERMISSION_WAITING_LIST_ADD": function() { return /* binding */ PERMISSION_WAITING_LIST_ADD; },
/* harmony export */   "PERMISSION_WAITING_LIST_DELETE": function() { return /* binding */ PERMISSION_WAITING_LIST_DELETE; },
/* harmony export */   "PERMISSION_WAITING_LIST_DELETE_TYPO": function() { return /* binding */ PERMISSION_WAITING_LIST_DELETE_TYPO; },
/* harmony export */   "PERMISSION_WAITING_LIST_EXPORT_EXCEL": function() { return /* binding */ PERMISSION_WAITING_LIST_EXPORT_EXCEL; },
/* harmony export */   "PERMISSION_WAITING_LIST_UPLOAD": function() { return /* binding */ PERMISSION_WAITING_LIST_UPLOAD; },
/* harmony export */   "PERMISSION_ADMISSION_DISCOUNT_MASTER_VIEW": function() { return /* binding */ PERMISSION_ADMISSION_DISCOUNT_MASTER_VIEW; },
/* harmony export */   "PERMISSION_ADMISSION_DISCOUNT_MASTER_ADD": function() { return /* binding */ PERMISSION_ADMISSION_DISCOUNT_MASTER_ADD; },
/* harmony export */   "PERMISSION_ADMISSION_DISCOUNT_MASTER_EDIT": function() { return /* binding */ PERMISSION_ADMISSION_DISCOUNT_MASTER_EDIT; },
/* harmony export */   "PERMISSION_ADMISSION_DISCOUNT_MASTER_DELETE": function() { return /* binding */ PERMISSION_ADMISSION_DISCOUNT_MASTER_DELETE; },
/* harmony export */   "PERMISSION_ADMISSION_DISCOUNT_MAPPING_VIEW": function() { return /* binding */ PERMISSION_ADMISSION_DISCOUNT_MAPPING_VIEW; },
/* harmony export */   "PERMISSION_ADMISSION_DISCOUNT_MAPPING_ADD": function() { return /* binding */ PERMISSION_ADMISSION_DISCOUNT_MAPPING_ADD; },
/* harmony export */   "PERMISSION_ADMISSION_DISCOUNT_MAPPING_EDIT": function() { return /* binding */ PERMISSION_ADMISSION_DISCOUNT_MAPPING_EDIT; },
/* harmony export */   "PERMISSION_ADMISSION_DISCOUNT_MAPPING_DELETE": function() { return /* binding */ PERMISSION_ADMISSION_DISCOUNT_MAPPING_DELETE; },
/* harmony export */   "PERMISSION_ADMISSION_DISCOUNT_APPROVAL_VIEW": function() { return /* binding */ PERMISSION_ADMISSION_DISCOUNT_APPROVAL_VIEW; },
/* harmony export */   "PERMISSION_ADMISSION_DISCOUNT_APPROVAL_APPROVE": function() { return /* binding */ PERMISSION_ADMISSION_DISCOUNT_APPROVAL_APPROVE; },
/* harmony export */   "PERMISSION_ADMISSION_FINAL_PAYMENT_STATUS_SYNC": function() { return /* binding */ PERMISSION_ADMISSION_FINAL_PAYMENT_STATUS_SYNC; }
/* harmony export */ });
/**
 * LIST PERMISSIONS SOKRATES
 */
const PERMISSION_ACADEMIC_CALENDAR_ADD = 'ACADEMIC_CALENDAR_ADD';
const PERMISSION_ACADEMIC_CALENDAR_ANGKATAN = 'ACADEMIC_CALENDAR_ANGKATAN';
const PERMISSION_ACADEMIC_CALENDAR_EDIT = 'ACADEMIC_CALENDAR_EDIT';
const PERMISSION_ACADEMIC_CALENDAR_REMOVE = 'ACADEMIC_CALENDAR_REMOVE';
const PERMISSION_ACADEMIC_CALENDAR_VIEW = 'ACADEMIC_CALENDAR_VIEW';
const PERMISSION_ACCOUNT_CHANGE_EMAIL = 'ACCOUNT_CHANGE_EMAIL';
const PERMISSION_ACCOUNT_CHANGE_PASSWORD = 'ACCOUNT_CHANGE_PASSWORD';
const PERMISSION_ACCOUNT_CHANGE_USERNAME = 'ACCOUNT_CHANGE_USERNAME';
const PERMISSION_ACCOUNT_VIEW = 'ACCOUNT_VIEW';
const PERMISSION_ADD_REPORT_CARD_GENERAL_SETTINGS = 'ADD_REPORT_CARD_GENERAL_SETTINGS';
const PERMISSION_ADD_REPORT_CARD_PARENT_SETTINGS = 'ADD_REPORT_CARD_PARENT_SETTINGS';
const PERMISSION_ADMISSION_ADMIN_REGISTRATION = 'ADMISSION_ADMIN_REGISTRATION';
const PERMISSION_ADMISSION_AGREEMENT_ADD = 'ADMISSION_AGREEMENT_ADD';
const PERMISSION_ADMISSION_AGREEMENT_EDIT = 'ADMISSION_AGREEMENT_EDIT';
const PERMISSION_ADMISSION_AGREEMENT_REMOVE = 'ADMISSION_AGREEMENT_REMOVE';
const PERMISSION_ADMISSION_AGREEMENT_VIEW = 'ADMISSION_AGREEMENT_VIEW';
const PERMISSION_ADMISSION_BATCH_ADD = 'ADMISSION_BATCH_ADD';
const PERMISSION_ADMISSION_BATCH_EDIT = 'ADMISSION_BATCH_EDIT';
const PERMISSION_ADMISSION_BATCH_REMOVE = 'ADMISSION_BATCH_REMOVE';
const PERMISSION_ADMISSION_BATCH_VIEW = 'ADMISSION_BATCH_VIEW';
const PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_VIEW = 'ADMISSION_CUSTOM_REGISTRATION_FORM_VIEW';
const PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_ADD = 'ADMISSION_CUSTOM_REGISTRATION_FORM_ADD';
const PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_EDIT = 'ADMISSION_CUSTOM_REGISTRATION_FORM_EDIT';
const PERMISSION_ADMISSION_CUSTOM_REGISTRATION_FORM_REMOVE = 'ADMISSION_CUSTOM_REGISTRATION_FORM_REMOVE';
const PERMISSION_ADMISSION_GENERATE_NIS = 'ADMISSION_GENERATE_NIS';
const PERMISSION_ADMISSION_CANDIDATE_VIEW = 'ADMISSION_CANDIDATE_VIEW';
const PERMISSION_ADMISSION_CANDIDATE_EXPORT = 'ADMISSION_CANDIDATE_EXPORT';
const PERMISSION_ADMISSION_CANDIDATE_UPLOAD_EXTERNAL = 'ADMISSION_CANDIDATE_UPLOAD_EXTERNAL';
const PERMISSION_ADMISSION_CANDIDATE_GENERATE_NIS = 'ADMISSION_CANDIDATE_GENERATE_NIS';
const PERMISSION_ADMISSION_CANDIDATE_DELETE = 'ADMISSION_CANDIDATE_DELETE';
const PERMISSION_ADMISSION_CANDIDATE_RESTORE = 'ADMISSION_CANDIDATE_RESTORE';
const PERMISSION_ADMISSION_CANDIDATE_CANCEL = 'ADMISSION_CANDIDATE_CANCEL';
const PERMISSION_ADMISSION_PARENT_REGISTRATION = 'ADMISSION_PARENT_REGISTRATION';
const PERMISSION_ADMISSION_PROFILE_EDIT = 'ADMISSION_PROFILE_EDIT';
const PERMISSION_ADMISSION_PROFILE_VIEW = 'ADMISSION_PROFILE_VIEW';
const PERMISSION_ADMISSION_INFORMATION = 'ADMISSION_INFORMATION';
const PERMISSION_ADMISSION_INTERNAL = 'ADMISSION_INTERNAL';
const PERMISSION_ADMISSION_REPORT_VIEW = 'ADMISSION_REPORT_VIEW';
const PERMISSION_ADMISSION_TEST_ATTENDANCE_VIEW = 'ADMISSION_TEST_ATTENDANCE_VIEW';
const PERMISSION_ADMISSION_TEST_ATTENDANCE_SCAN = 'ADMISSION_TEST_ATTENDANCE_SCAN';
const PERMISSION_ADMISSION_TEST_ATTENDANCE_SAVE = 'ADMISSION_TEST_ATTENDANCE_SAVE';
const PERMISSION_ADMISSION_TEST_CRITERIA_ADD = 'ADMISSION_TEST_CRITERIA_ADD';
const PERMISSION_ADMISSION_TEST_CRITERIA_ADD_EXISTING = 'ADMISSION_TEST_CRITERIA_ADD_EXISTING';
const PERMISSION_ADMISSION_TEST_CRITERIA_EDIT = 'ADMISSION_TEST_CRITERIA_EDIT';
const PERMISSION_ADMISSION_TEST_CRITERIA_REMOVE = 'ADMISSION_TEST_CRITERIA_REMOVE';
const PERMISSION_ADMISSION_TEST_CRITERIA_VIEW = 'ADMISSION_TEST_CRITERIA_VIEW';
const PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_ADD = 'ADMISSION_TEST_SCHEDULE_PERIOD_ADD';
const PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_EDIT = 'ADMISSION_TEST_SCHEDULE_PERIOD_EDIT';
const PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_EXPORT_EXCEL = 'ADMISSION_TEST_SCHEDULE_PERIOD_EXPORT_EXCEL';
const PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_REMOVE = 'ADMISSION_TEST_SCHEDULE_PERIOD_REMOVE';
const PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_SEND_EMAIL = 'ADMISSION_TEST_SCHEDULE_PERIOD_SEND_EMAIL';
const PERMISSION_ADMISSION_TEST_SCHEDULE_PERIOD_VIEW = 'ADMISSION_TEST_SCHEDULE_PERIOD_VIEW';
const PERMISSION_ADMISSION_UPLOAD_TEST_SCORE_ADD = 'ADMISSION_UPLOAD_TEST_SCORE_ADD';
const PERMISSION_ADMISSION_UPLOAD_TEST_SCORE_VIEW = 'ADMISSION_UPLOAD_TEST_SCORE_VIEW';
const PERMISSION_ADMISSION_FEE_TRANSACTION_VIEW = 'ADMISSION_FEE_TRANSACTION_VIEW';
const PERMISSION_ADMISSION_FEE_TRANSACTION_EDIT = 'ADMISSION_FEE_TRANSACTION_EDIT';
const PERMISSION_ADMISSION_FEE_TRANSACTION_DELETE = 'ADMISSION_FEE_TRANSACTION_DELETE';
const PERMISSION_ADMISSION_FEE_TRANSACTION_NUMBER_VIEW = 'ADMISSION_FEE_TRANSACTION_NUMBER_VIEW';
const PERMISSION_ADMISSION_FEE_TRANSACTION_CREATE_INSTALLMENT = 'ADMISSION_FEE_TRANSACTION_CREATE_INSTALLMENT';
const PERMISSION_ADMISSION_BANK_ACCOUNT_VIEW = 'ADMISSION_BANK_ACCOUNT_VIEW';
const PERMISSION_ADMISSION_BANK_ACCOUNT_ADD = 'ADMISSION_BANK_ACCOUNT_ADD';
const PERMISSION_ADMISSION_BANK_ACCOUNT_EDIT = 'ADMISSION_BANK_ACCOUNT_EDIT';
const PERMISSION_ADMISSION_BANK_ACCOUNT_DELETE = 'ADMISSION_BANK_ACCOUNT_DELETE';
const PERMISSION_ADMISSION_REGISTER_PPDB_VIEW = 'ADMISSION_REGISTER_PPDB_VIEW';
const PERMISSION_ADMISSION_CANDIDATE_REPORT_VIEW = 'ADMISSION_CANDIDATE_REPORT_VIEW';
const PERMISSION_ADMISSION_REGISTRATION = 'ADMISSION_REGISTRATION';
const PERMISSION_ADMISSION_REGISTRATION_SIBLING = 'ADMISSION_REGISTRATION_SIBLING';
const PERMISSION_ANNOUNCEMENT_ADD = 'ANNOUNCEMENT_ADD';
const PERMISSION_ANNOUNCEMENT_DELETE = 'ANNOUNCEMENT_DELETE';
const PERMISSION_ANNOUNCEMENT_EDIT = 'ANNOUNCEMENT_EDIT';
const PERMISSION_ANNOUNCEMENT_VIEW = 'ANNOUNCEMENT_VIEW';
const PERMISSION_APPOINTMENT_ADD = 'APPOINTMENT_ADD';
const PERMISSION_APPOINTMENT_BOOKING_VIEW = 'APPOINTMENT_BOOKING_VIEW';
const PERMISSION_APPOINTMENT_DELETE = 'APPOINTMENT_DELETE';
const PERMISSION_APPOINTMENT_EDIT = 'APPOINTMENT_EDIT';
const PERMISSION_APPOINTMENT_TEACHER_VIEW = 'APPOINTMENT_TEACHER_VIEW';
const PERMISSION_APPOINTMENT_VIEW = 'APPOINTMENT_VIEW';
const PERMISSION_APPROVER_SETUP_ADD = 'APPROVER_SETUP_ADD';
const PERMISSION_APPROVER_SETUP_DELETE = 'APPROVER_SETUP_DELETE';
const PERMISSION_APPROVER_SETUP_EDIT = 'APPROVER_SETUP_EDIT';
const PERMISSION_APPROVER_SETUP_VIEW = 'APPROVER_SETUP_VIEW';
const PERMISSION_ASSET_MANAGEMENT_ASSET_TRANSACTION_VIEW = 'ASSET_MANAGEMENT_ASSET_TRANSACTION_VIEW';
const PERMISSION_ASSET_MANAGEMENT_INVENTORY_TRANSACTION_VIEW = 'ASSET_MANAGEMENT_INVENTORY_TRANSACTION_VIEW';
const PERMISSION_ASSET_MANAGEMENT_MASTER_ASSET_VIEW = 'ASSET_MANAGEMENT_MASTER_ASSET_VIEW';
const PERMISSION_ASSET_MANAGEMENT_MASTER_INVENTORY_VIEW = 'ASSET_MANAGEMENT_MASTER_INVENTORY_VIEW';
const PERMISSION_ASSET_MANAGEMENT_VIEW = 'ASSET_MANAGEMENT_VIEW';
const PERMISSION_ATTENDANCE_DAILY_BY_ADMIN_VIEW = 'ATTENDANCE_DAILY_BY_ADMIN_VIEW';
const PERMISSION_ATTENDANCE_DAILY_INPUT = 'ATTENDANCE_DAILY_INPUT';
const PERMISSION_ATTENDANCE_DAILY_VIEW = 'ATTENDANCE_DAILY_VIEW';
const PERMISSION_ATTENDANCE_DISABLE_DATE = 'ATTENDANCE_DISABLE_DATE';
const PERMISSION_ATTENDANCE_GENERATE_PRESENT_DAILY = 'ATTENDANCE_GENERATE_PRESENT_DAILY';
const PERMISSION_ATTENDANCE_GENERATE_PRESENT_MONTHLY = 'ATTENDANCE_GENERATE_PRESENT_MONTHLY';
const PERMISSION_ATTENDANCE_HOME_LEARNING = 'ATTENDANCE_HOME_LEARNING';
const PERMISSION_ATTENDANCE_HOME_LEARNING_GENERATE_DAILY = 'ATTENDANCE_HOME_LEARNING_GENERATE_DAILY';
const PERMISSION_ATTENDANCE_HOME_LEARNING_GENERATE_MONTHLY = 'ATTENDANCE_HOME_LEARNING_GENERATE_MONTHLY';
const PERMISSION_ATTENDANCE_SESSION_INPUT = 'ATTENDANCE_SESSION_INPUT';
const PERMISSION_ATTENDANCE_SESSION_STUDENT_ABSENT = 'ATTENDANCE_SESSION_STUDENT_ABSENT';
const PERMISSION_ATTENDANCE_SESSION_TEACHER_NOT_INPUT = 'ATTENDANCE_SESSION_TEACHER_NOT_INPUT';
const PERMISSION_STUDENT_ATTENDANCE_SESSION_CLASS_OPTIONS = 'STUDENT_ATTENDANCE_SESSION_CLASS_OPTIONS';
const PERMISSION_ATTENDANCE_TEACHER_HOME_LEARNING = 'ATTENDANCE_TEACHER_HOME_LEARNING';
const PERMISSION_AUDIT_VIEW = 'AUDIT_VIEW';
const PERMISSION_BOOK_ORDER_ADD = 'BOOK_ORDER_ADD';
const PERMISSION_BOOK_ORDER_ADMIN_VIEW = 'BOOK_ORDER_ADMIN_VIEW';
const PERMISSION_BOOK_ORDER_DELETE = 'BOOK_ORDER_DELETE';
const PERMISSION_BOOK_ORDER_EDIT = 'BOOK_ORDER_EDIT';
const PERMISSION_BOOK_ORDER_VIEW = 'BOOK_ORDER_VIEW';
const PERMISSION_CHANGE_USER = 'CHANGE_USER';
const PERMISSION_CLASS_ALLOCATION_ADD = 'CLASS_ALLOCATION_ADD';
const PERMISSION_CLASS_ALLOCATION_DELETE = 'CLASS_ALLOCATION_DELETE';
const PERMISSION_CLASS_ALLOCATION_EDIT = 'CLASS_ALLOCATION_EDIT';
const PERMISSION_CLASS_ALLOCATION_MIGRATE = 'CLASS_ALLOCATION_MIGRATE';
const PERMISSION_CLASS_ALLOCATION_VIEW = 'CLASS_ALLOCATION_VIEW';
const PERMISSION_COMPETENCIES_ADD = 'COMPETENCIES_ADD';
const PERMISSION_COMPETENCIES_CLONE_COMPONENT = 'COMPETENCIES_CLONE_COMPONENT';
const PERMISSION_COMPETENCIES_CLONE_INDICATOR = 'COMPETENCIES_CLONE_INDICATOR';
const PERMISSION_COMPETENCIES_CLONE_SUBCOMPONENT = 'COMPETENCIES_CLONE_SUBCOMPONENT';
const PERMISSION_COMPETENCIES_CLONE_SUBINDICATOR = 'COMPETENCIES_CLONE_SUBINDICATOR';
const PERMISSION_COMPETENCIES_DELETE = 'COMPETENCIES_DELETE';
const PERMISSION_COMPETENCIES_EDIT = 'COMPETENCIES_EDIT';
const PERMISSION_COMPETENCIES_VIEW = 'COMPETENCIES_VIEW';
const PERMISSION_CRITERIA_SETUP_ADD = 'CRITERIA_SETUP_ADD';
const PERMISSION_CRITERIA_SETUP_DELETE = 'CRITERIA_SETUP_DELETE';
const PERMISSION_CRITERIA_SETUP_EDIT = 'CRITERIA_SETUP_EDIT';
const PERMISSION_CRITERIA_SETUP_VIEW = 'CRITERIA_SETUP_VIEW';
const PERMISSION_DASHBOARD_PRINCIPAL_ATTENDANCE = 'DASHBOARD_PRINCIPAL_ATTENDANCE';
const PERMISSION_DASHBOARD_PRINCIPAL_SCORE = 'DASHBOARD_PRINCIPAL_SCORE';
const PERMISSION_DASHBOARD_STUDENT_ATTENDANCE = 'DASHBOARD_STUDENT_ATTENDANCE';
const PERMISSION_DASHBOARD_STUDENT_EXCUL_ATTENDANCE = 'DASHBOARD_STUDENT_EXCUL_ATTENDANCE';
const PERMISSION_DASHBOARD_STUDENT_GALLERY = 'DASHBOARD_STUDENT_GALLERY';
const PERMISSION_DASHBOARD_STUDENT_LRC = 'DASHBOARD_STUDENT_LRC';
const PERMISSION_DASHBOARD_STUDENT_PROFILE = 'DASHBOARD_STUDENT_PROFILE';
const PERMISSION_DASHBOARD_STUDENT_PTC = 'DASHBOARD_STUDENT_PTC';
const PERMISSION_DASHBOARD_STUDENT_SCHEDULE = 'DASHBOARD_STUDENT_SCHEDULE';
const PERMISSION_DASHBOARD_STUDENT_SCHOOL_FEE = 'DASHBOARD_STUDENT_SCHOOL_FEE';
const PERMISSION_DASHBOARD_STUDENT_SCHOOL_INFO = 'DASHBOARD_STUDENT_SCHOOL_INFO';
const PERMISSION_DASHBOARD_STUDENT_SCORE = 'DASHBOARD_STUDENT_SCORE';
const PERMISSION_DASHBOARD_TEACHER_ACADEMIC_YEAR = 'DASHBOARD_TEACHER_ACADEMIC_YEAR';
const PERMISSION_DASHBOARD_TEACHER_CLASS = 'DASHBOARD_TEACHER_CLASS';
const PERMISSION_DASHBOARD_TEACHER_GALLERY = 'DASHBOARD_TEACHER_GALLERY';
const PERMISSION_DASHBOARD_TEACHER_HOMEROOM_ATTENDANCE = 'DASHBOARD_TEACHER_HOMEROOM_ATTENDANCE';
const PERMISSION_DASHBOARD_TEACHER_HOMEROOM_SCORE = 'DASHBOARD_TEACHER_HOMEROOM_SCORE';
const PERMISSION_DASHBOARD_TEACHER_PROFILE = 'DASHBOARD_TEACHER_PROFILE';
const PERMISSION_DASHBOARD_TEACHER_SCHEDULE = 'DASHBOARD_TEACHER_SCHEDULE';
const PERMISSION_DASHBOARD_TEACHER_SCHOOL_INFO = 'DASHBOARD_TEACHER_SCHOOL_INFO';
const PERMISSION_DASHBOARD_TEACHER_SCORE = 'DASHBOARD_TEACHER_SCORE';
const PERMISSION_DASHBOARD_TEACHER_SUBJECT = 'DASHBOARD_TEACHER_SUBJECT';
const PERMISSION_DASHBOARD_WIDGET_PREDICTION_STUDENT_SCORE = 'DASHBOARD_WIDGET_PREDICTION_STUDENT_SCORE';
const PERMISSION_DASHBOARD_WIDGET_PROFILE_STUDENT = 'DASHBOARD_WIDGET_PROFILE_STUDENT';
const PERMISSION_DASHBOARD_WIDGET_PROFILE_TEACHER = 'DASHBOARD_WIDGET_PROFILE_TEACHER';
const PERMISSION_DASHBOARD_WIDGET_SCHOOL_INFO = 'DASHBOARD_WIDGET_SCHOOL_INFO';
const PERMISSION_DASHBOARD_WIDGET_STUDENT_ATTENDANCE_COMPARISON_HOMEROOM_TEACHER = 'DASHBOARD_WIDGET_STUDENT_ATTENDANCE_COMPARISON_HOMEROOM_TEACHER';
const PERMISSION_DASHBOARD_WIDGET_STUDENT_ATTENDANCE_COMPARISON_KEPALA_SEKOLAH = 'DASHBOARD_WIDGET_STUDENT_ATTENDANCE_COMPARISON_KEPALA_SEKOLAH';
const PERMISSION_DASHBOARD_WIDGET_STUDENT_GRADE_PASS_COMPARISON_KEPALA_SEKOLAH = 'DASHBOARD_WIDGET_STUDENT_GRADE_PASS_COMPARISON_KEPALA_SEKOLAH';
const PERMISSION_DASHBOARD_WIDGET_STUDENT_GRADE_PASS_COMPARISON_YAYASAN = 'DASHBOARD_WIDGET_STUDENT_GRADE_PASS_COMPARISON_YAYASAN';
const PERMISSION_DASHBOARD_WIDGET_STUDENT_GRADUATION_COMPARISON_KEPALA_SEKOLAH = 'DASHBOARD_WIDGET_STUDENT_GRADUATION_COMPARISON_KEPALA_SEKOLAH';
const PERMISSION_DASHBOARD_WIDGET_STUDENT_GRADUATION_COMPARISON_YAYASAN = 'DASHBOARD_WIDGET_STUDENT_GRADUATION_COMPARISON_YAYASAN';
const PERMISSION_DASHBOARD_WIDGET_STUDENT_SCHOOL_FEE_COMPARISON_KEPALA_SEKOLAH = 'DASHBOARD_WIDGET_STUDENT_SCHOOL_FEE_COMPARISON_KEPALA_SEKOLAH';
const PERMISSION_DASHBOARD_WIDGET_STUDENT_SCHOOL_FEE_COMPARISON_YAYASAN = 'DASHBOARD_WIDGET_STUDENT_SCHOOL_FEE_COMPARISON_YAYASAN';
const PERMISSION_DASHBOARD_WIDGET_STUDENT_TOTAL_COMPARISON_KEPALA_SEKOLAH = 'DASHBOARD_WIDGET_STUDENT_TOTAL_COMPARISON_KEPALA_SEKOLAH';
const PERMISSION_DASHBOARD_WIDGET_STUDENT_TOTAL_COMPARISON_YAYASAN = 'DASHBOARD_WIDGET_STUDENT_TOTAL_COMPARISON_YAYASAN';
const PERMISSION_DASHBOARD_WIDGET_TEACHER_CLASS = 'DASHBOARD_WIDGET_TEACHER_CLASS';
const PERMISSION_DASHBOARD_WIDGET_TEACHER_GALLERY = 'DASHBOARD_WIDGET_TEACHER_GALLERY';
const PERMISSION_DASHBOARD_WIDGET_TEACHER_SCHEDULE = 'DASHBOARD_WIDGET_TEACHER_SCHEDULE';
const PERMISSION_DASHBOARD_WIDGET_TEACHER_SUBJECT = 'DASHBOARD_WIDGET_TEACHER_SUBJECT';
const PERMISSION_DETAIL_SCORE_MANDARIN = 'DETAIL_SCORE_MANDARIN';
const PERMISSION_ELECTIVES_INPUT_ATTENDANCE = 'ELECTIVES_INPUT_ATTENDANCE';
const PERMISSION_ELECTIVES_MAPPING_ADD = 'ELECTIVES_MAPPING_ADD';
const PERMISSION_ELECTIVES_MAPPING_DELETE = 'ELECTIVES_MAPPING_DELETE';
const PERMISSION_ELECTIVES_MAPPING_EDIT = 'ELECTIVES_MAPPING_EDIT';
const PERMISSION_ELECTIVES_MAPPING_VIEW = 'ELECTIVES_MAPPING_VIEW';
const PERMISSION_ELECTIVES_MASTER_CATEGORY_ADD = 'ELECTIVES_MASTER_CATEGORY_ADD';
const PERMISSION_ELECTIVES_MASTER_CATEGORY_DELETE = 'ELECTIVES_MASTER_CATEGORY_DELETE';
const PERMISSION_ELECTIVES_MASTER_CATEGORY_EDIT = 'ELECTIVES_MASTER_CATEGORY_EDIT';
const PERMISSION_ELECTIVES_MASTER_CATEGORY_VIEW = 'ELECTIVES_MASTER_CATEGORY_VIEW';
const PERMISSION_ELECTIVES_MASTER_COACH_ADD = 'ELECTIVES_MASTER_COACH_ADD';
const PERMISSION_ELECTIVES_MASTER_COACH_DELETE = 'ELECTIVES_MASTER_COACH_DELETE';
const PERMISSION_ELECTIVES_MASTER_COACH_EDIT = 'ELECTIVES_MASTER_COACH_EDIT';
const PERMISSION_ELECTIVES_MASTER_COACH_VIEW = 'ELECTIVES_MASTER_COACH_VIEW';
const PERMISSION_ELECTIVES_MASTER_ELECTIVES_ADD = 'ELECTIVES_MASTER_ELECTIVES_ADD';
const PERMISSION_ELECTIVES_MASTER_ELECTIVES_DELETE = 'ELECTIVES_MASTER_ELECTIVES_DELETE';
const PERMISSION_ELECTIVES_MASTER_ELECTIVES_EDIT = 'ELECTIVES_MASTER_ELECTIVES_EDIT';
const PERMISSION_ELECTIVES_MASTER_ELECTIVES_VIEW = 'ELECTIVES_MASTER_ELECTIVES_VIEW';
const PERMISSION_ELECTIVES_PARTICIPANT_ADD = 'ELECTIVES_PARTICIPANT_ADD';
const PERMISSION_ELECTIVES_PARTICIPANT_DELETE = 'ELECTIVES_PARTICIPANT_DELETE';
const PERMISSION_ELECTIVES_PARTICIPANT_EDIT = 'ELECTIVES_PARTICIPANT_EDIT';
const PERMISSION_ELECTIVES_PARTICIPANT_VIEW = 'ELECTIVES_PARTICIPANT_VIEW';
const PERMISSION_ELECTIVES_RULE_ADD = 'ELECTIVES_RULE_ADD';
const PERMISSION_ELECTIVES_RULE_DELETE = 'ELECTIVES_RULE_DELETE';
const PERMISSION_ELECTIVES_RULE_EDIT = 'ELECTIVES_RULE_EDIT';
const PERMISSION_ELECTIVES_RULE_VIEW = 'ELECTIVES_RULE_VIEW';
const PERMISSION_ELECTIVES_SCP_ONLINE_REGISTRATION = 'ELECTIVES_SCP_ONLINE_REGISTRATION';
const PERMISSION_EVENT_CALENDAR_ADD = 'EVENT_CALENDAR_ADD';
const PERMISSION_EVENT_CALENDAR_EDIT = 'EVENT_CALENDAR_EDIT';
const PERMISSION_EVENT_CALENDAR_REMOVE = 'EVENT_CALENDAR_REMOVE';
const PERMISSION_EVENT_CALENDAR_VIEW = 'EVENT_CALENDAR_VIEW';
const PERMISSION_EVENT_CATEGORY_ADD = 'EVENT_CATEGORY_ADD';
const PERMISSION_EVENT_CATEGORY_EDIT = 'EVENT_CATEGORY_EDIT';
const PERMISSION_EVENT_CATEGORY_REMOVE = 'EVENT_CATEGORY_REMOVE';
const PERMISSION_EVENT_CATEGORY_VIEW = 'EVENT_CATEGORY_VIEW';
const PERMISSION_FINANCE_ADD = 'FINANCE_ADD';
const PERMISSION_FINANCE_DELETE = 'FINANCE_DELETE';
const PERMISSION_FINANCE_EDIT = 'FINANCE_EDIT';
const PERMISSION_FINANCE_VIEW = 'FINANCE_VIEW';
const PERMISSION_GALLERY_ADMIN_VIEW = 'GALLERY_ADMIN_VIEW';
const PERMISSION_GALLERY_ALBUM_DELETE = 'GALLERY_ALBUM_DELETE';
const PERMISSION_GALLERY_ALBUM_EDIT = 'GALLERY_ALBUM_EDIT';
const PERMISSION_GALLERY_ALBUM_PUBLISH = 'GALLERY_ALBUM_PUBLISH';
const PERMISSION_GALLERY_ALBUM_UPLOAD = 'GALLERY_ALBUM_UPLOAD';
const PERMISSION_GALLERY_ALBUM_VIEW = 'GALLERY_ALBUM_VIEW';
const PERMISSION_GALLERY_NEWSLETTERS_DELETE = 'GALLERY_NEWSLETTERS_DELETE';
const PERMISSION_GALLERY_NEWSLETTERS_EDIT = 'GALLERY_NEWSLETTERS_EDIT';
const PERMISSION_GALLERY_NEWSLETTERS_UPLOAD = 'GALLERY_NEWSLETTERS_UPLOAD';
const PERMISSION_GALLERY_NEWSLETTERS_VIEW = 'GALLERY_NEWSLETTERS_VIEW';
const PERMISSION_GALLERY_PARENT_VIEW = 'GALLERY_PARENT_VIEW';
const PERMISSION_GRADUATE_APPROVAL_VIEW = 'GRADUATE_APPROVAL_VIEW';
const PERMISSION_GRADUATE_STATUS_VIEW = 'GRADUATE_STATUS_VIEW';
const PERMISSION_HOMEWORK_CALENDAR_ADD = 'HOMEWORK_CALENDAR_ADD';
const PERMISSION_HOMEWORK_CALENDAR_DELETE = 'HOMEWORK_CALENDAR_DELETE';
const PERMISSION_HOMEWORK_CALENDAR_EDIT = 'HOMEWORK_CALENDAR_EDIT';
const PERMISSION_HOMEWORK_CALENDAR_VIEW = 'HOMEWORK_CALENDAR_VIEW';
const PERMISSION_HOMEWORK_SETUP_ADD = 'HOMEWORK_SETUP_ADD';
const PERMISSION_HOMEWORK_SETUP_DELETE = 'HOMEWORK_SETUP_DELETE';
const PERMISSION_HOMEWORK_SETUP_EDIT = 'HOMEWORK_SETUP_EDIT';
const PERMISSION_HOMEWORK_SETUP_VIEW = 'HOMEWORK_SETUP_VIEW';
const PERMISSION_IMPORTANT_INFORMATION_VIEW = 'IMPORTANT_INFORMATION_VIEW';
const PERMISSION_INVITATION_PLANNER_VIEW = 'INVITATION_PLANNER_VIEW';
const PERMISSION_ITEM_APPROVAL_BOOK_EXPORT = 'ITEM_APPROVAL_BOOK_EXPORT';
const PERMISSION_ITEM_APPROVAL_BOOK_REJECT_APPROVE = 'ITEM_APPROVAL_BOOK_REJECT_APPROVE';
const PERMISSION_ITEM_APPROVAL_BOOK_VIEW = 'ITEM_APPROVAL_BOOK_VIEW';
const PERMISSION_ITEM_APPROVAL_OTHERS_EXPORT = 'ITEM_APPROVAL_OTHERS_EXPORT';
const PERMISSION_ITEM_APPROVAL_OTHERS_REJECT_APPROVE = 'ITEM_APPROVAL_OTHERS_REJECT_APPROVE';
const PERMISSION_ITEM_APPROVAL_OTHERS_VIEW = 'ITEM_APPROVAL_OTHERS_VIEW';
const PERMISSION_ITEM_APPROVAL_STATIONERY_EXPORT = 'ITEM_APPROVAL_STATIONERY_EXPORT';
const PERMISSION_ITEM_APPROVAL_STATIONERY_REJECT_APPROVE = 'ITEM_APPROVAL_STATIONERY_REJECT_APPROVE';
const PERMISSION_ITEM_APPROVAL_STATIONERY_VIEW = 'ITEM_APPROVAL_STATIONERY_VIEW';
const PERMISSION_ITEM_APPROVAL_UNIFORM_EXPORT = 'ITEM_APPROVAL_UNIFORM_EXPORT';
const PERMISSION_ITEM_APPROVAL_UNIFORM_REJECT_APPROVE = 'ITEM_APPROVAL_UNIFORM_REJECT_APPROVE';
const PERMISSION_ITEM_APPROVAL_UNIFORM_VIEW = 'ITEM_APPROVAL_UNIFORM_VIEW';
const PERMISSION_ITEM_APPROVAL_VIEW = 'ITEM_APPROVAL_VIEW';
const PERMISSION_LETTERS_VIEW = 'LETTERS_VIEW';
const PERMISSION_LIBRARY_BORROW_ADD = 'LIBRARY_BORROW_ADD';
const PERMISSION_LIBRARY_BORROW_DELETE = 'LIBRARY_BORROW_DELETE';
const PERMISSION_LIBRARY_BORROW_EDIT = 'LIBRARY_BORROW_EDIT';
const PERMISSION_LIBRARY_BORROW_VIEW = 'LIBRARY_BORROW_VIEW';
const PERMISSION_LIBRARY_CATEGORY_ADD = 'LIBRARY_CATEGORY_ADD';
const PERMISSION_LIBRARY_CATEGORY_DELETE = 'LIBRARY_CATEGORY_DELETE';
const PERMISSION_LIBRARY_CATEGORY_EDIT = 'LIBRARY_CATEGORY_EDIT';
const PERMISSION_LIBRARY_CATEGORY_VIEW = 'LIBRARY_CATEGORY_VIEW';
const PERMISSION_LIBRARY_COLLECTION_ADD = 'LIBRARY_COLLECTION_ADD';
const PERMISSION_LIBRARY_COLLECTION_DELETE = 'LIBRARY_COLLECTION_DELETE';
const PERMISSION_LIBRARY_COLLECTION_EDIT = 'LIBRARY_COLLECTION_EDIT';
const PERMISSION_LIBRARY_COLLECTION_VIEW = 'LIBRARY_COLLECTION_VIEW';
const PERMISSION_LIBRARY_COLLECTION_EXPORT_EXCEL = 'LIBRARY_COLLECTION_EXPORT_EXCEL';
const PERMISSION_LIBRARY_COLLECTION_UPLOAD = 'LIBRARY_COLLECTION_UPLOAD';
const PERMISSION_LIBRARY_FORMAT_ADD = 'LIBRARY_FORMAT_ADD';
const PERMISSION_LIBRARY_FORMAT_DELETE = 'LIBRARY_FORMAT_DELETE';
const PERMISSION_LIBRARY_FORMAT_EDIT = 'LIBRARY_FORMAT_EDIT';
const PERMISSION_LIBRARY_FORMAT_VIEW = 'LIBRARY_FORMAT_VIEW';
const PERMISSION_LIBRARY_LOCATION_SHELVES_ADD = 'LIBRARY_LOCATION_SHELVES_ADD';
const PERMISSION_LIBRARY_LOCATION_SHELVES_DELETE = 'LIBRARY_LOCATION_SHELVES_DELETE';
const PERMISSION_LIBRARY_LOCATION_SHELVES_EDIT = 'LIBRARY_LOCATION_SHELVES_EDIT';
const PERMISSION_LIBRARY_LOCATION_SHELVES_VIEW = 'LIBRARY_LOCATION_SHELVES_VIEW';
const PERMISSION_LIBRARY_PUBLISHER_ADD = 'LIBRARY_PUBLISHER_ADD';
const PERMISSION_LIBRARY_PUBLISHER_DELETE = 'LIBRARY_PUBLISHER_DELETE';
const PERMISSION_LIBRARY_PUBLISHER_EDIT = 'LIBRARY_PUBLISHER_EDIT';
const PERMISSION_LIBRARY_PUBLISHER_VIEW = 'LIBRARY_PUBLISHER_VIEW';
const PERMISSION_LIBRARY_RETURN_ADD = 'LIBRARY_RETURN_ADD';
const PERMISSION_LIBRARY_RETURN_DELETE = 'LIBRARY_RETURN_DELETE';
const PERMISSION_LIBRARY_RETURN_EDIT = 'LIBRARY_RETURN_EDIT';
const PERMISSION_LIBRARY_RETURN_VIEW = 'LIBRARY_RETURN_VIEW';
const PERMISSION_LIBRARY_RULE_SETTING = 'LIBRARY_RULE_SETTING';
const PERMISSION_LIBRARY_SETTING_RULE_VIEW = 'LIBRARY_RULE_SETTING_RULE_VIEW';
const PERMISSION_LIBRARY_SETTING_RULE_ADD = 'LIBRARY_RULE_SETTING_RULE_ADD';
const PERMISSION_LIBRARY_SETTING_RULE_DELETE = 'LIBRARY_RULE_SETTING_RULE_DELETE';
const PERMISSION_LIBRARY_TRANSACTION_HISTORY_ADD = 'LIBRARY_TRANSACTION_HISTORY_ADD';
const PERMISSION_LIBRARY_TRANSACTION_HISTORY_DELETE = 'LIBRARY_TRANSACTION_HISTORY_DELETE';
const PERMISSION_LIBRARY_TRANSACTION_HISTORY_EDIT = 'LIBRARY_TRANSACTION_HISTORY_EDIT';
const PERMISSION_LIBRARY_TRANSACTION_HISTORY_VIEW = 'LIBRARY_TRANSACTION_HISTORY_VIEW';
const PERMISSION_LIBRARY_TRANSACTION_HISTORY_EXPORT_EXCEL = 'LIBRARY_TRANSACTION_HISTORY_EXPORT_EXCEL';
const PERMISSION_LIBRARY_TRANSACTION_HISTORY_UPLOAD = 'LIBRARY_TRANSACTION_HISTORY_UPLOAD';
const PERMISSION_LIBRARY_VIEW_CATEGORY = 'LIBRARY_VIEW_CATEGORY';
const PERMISSION_LIBRARY_VIEW_COLLECTION = 'LIBRARY_VIEW_COLLECTION';
const PERMISSION_LIBRARY_VIEW_FORMAT = 'LIBRARY_VIEW_FORMAT';
const PERMISSION_LIBRARY_VIEW_LOCATION = 'LIBRARY_VIEW_LOCATION';
const PERMISSION_LIBRARY_VIEW_PUBLISHER = 'LIBRARY_VIEW_PUBLISHER';
const PERMISSION_LIBRARY_VIEW_SETTING = 'LIBRARY_VIEW_SETTING';
const PERMISSION_LIST_OF_USERNAME_RESET_PARENT_PASSWORD = 'LIST_OF_USERNAME_RESET_PARENT_PASSWORD';
const PERMISSION_LIST_OF_USERNAME_RESET_STUDENT_PASSWORD = 'LIST_OF_USERNAME_RESET_STUDENT_PASSWORD';
const PERMISSION_LMS_ASSIGNMENT_ADD = 'LMS_ASSIGNMENT_ADD';
const PERMISSION_LMS_ASSIGNMENT_DELETE = 'LMS_ASSIGNMENT_DELETE';
const PERMISSION_LMS_ASSIGNMENT_EDIT = 'LMS_ASSIGNMENT_EDIT';
const PERMISSION_LMS_ASSIGNMENT_REPORT = 'LMS_ASSIGNMENT_REPORT';
const PERMISSION_LMS_ASSIGNMENT_REPORT_PARTICIPANT = 'LMS_ASSIGNMENT_REPORT_PARTICIPANT';
const PERMISSION_LMS_ASSIGNMENT_REPORT_SUMMARY = 'LMS_ASSIGNMENT_REPORT_SUMMARY';
const PERMISSION_LMS_ASSIGNMENT_VIEW = 'LMS_ASSIGNMENT_VIEW';
const PERMISSION_LMS_COURSE_ADD = 'LMS_COURSE_ADD';
const PERMISSION_LMS_COURSE_DELETE = 'LMS_COURSE_DELETE';
const PERMISSION_LMS_COURSE_DETAIL = 'LMS_COURSE_DETAIL';
const PERMISSION_LMS_COURSE_EDIT = 'LMS_COURSE_EDIT';
const PERMISSION_LMS_COURSE_VIEW = 'LMS_COURSE_VIEW';
const PERMISSION_LMS_DASHBOARD_WIDGET_QUESTION = 'LMS_DASHBOARD_WIDGET_QUESTION';
const PERMISSION_LMS_DASHBOARD_WIDGET_QUESTION_TYPE = 'LMS_DASHBOARD_WIDGET_QUESTION_TYPE';
const PERMISSION_LMS_DASHBOARD_WIDGET_QUIZ = 'LMS_DASHBOARD_WIDGET_QUIZ';
const PERMISSION_LMS_DASHBOARD_WIDGET_STUDENT_PARTICIPATION = 'LMS_DASHBOARD_WIDGET_STUDENT_PARTICIPATION';
const PERMISSION_LMS_DASHBOARD_WIDGET_STUDENT_SCORE = 'LMS_DASHBOARD_WIDGET_STUDENT_SCORE';
const PERMISSION_LMS_DASHBOARD_WIDGET_TOTAL_CONTENT = 'LMS_DASHBOARD_WIDGET_TOTAL_CONTENT';
const PERMISSION_LMS_DASHBOARD_WIDGET_TOTAL_CONTENT_TEACHER = 'LMS_DASHBOARD_WIDGET_TOTAL_CONTENT_TEACHER';
const PERMISSION_LMS_FORUM_ADD = 'LMS_FORUM_ADD';
const PERMISSION_LMS_FORUM_DELETE = 'LMS_FORUM_DELETE';
const PERMISSION_LMS_FORUM_EDIT = 'LMS_FORUM_EDIT';
const PERMISSION_LMS_FORUM_POST_ADD = 'LMS_FORUM_POST_ADD';
const PERMISSION_LMS_FORUM_POST_VIEW = 'LMS_FORUM_POST_VIEW';
const PERMISSION_LMS_FORUM_VIEW = 'LMS_FORUM_VIEW';
const PERMISSION_LMS_QUESTION_BANK_ADD = 'LMS_QUESTION_BANK_ADD';
const PERMISSION_LMS_QUESTION_BANK_DELETE = 'LMS_QUESTION_BANK_DELETE';
const PERMISSION_LMS_QUESTION_BANK_EDIT = 'LMS_QUESTION_BANK_EDIT';
const PERMISSION_LMS_QUESTION_BANK_VIEW = 'LMS_QUESTION_BANK_VIEW';
const PERMISSION_LMS_QUIZ_ADD = 'LMS_QUIZ_ADD';
const PERMISSION_LMS_QUIZ_DELETE = 'LMS_QUIZ_DELETE';
const PERMISSION_LMS_QUIZ_EDIT = 'LMS_QUIZ_EDIT';
const PERMISSION_LMS_QUIZ_EXPIRED = 'LMS_QUIZ_EXPIRED';
const PERMISSION_LMS_QUIZ_REPORT = 'LMS_QUIZ_REPORT';
const PERMISSION_LMS_QUIZ_REPORT_PARTICIPANT = 'LMS_QUIZ_REPORT_PARTICIPANT';
const PERMISSION_LMS_QUIZ_REPORT_QUESTION = 'LMS_QUIZ_REPORT_QUESTION';
const PERMISSION_LMS_QUIZ_REPORT_SUMMARY = 'LMS_QUIZ_REPORT_SUMMARY';
const PERMISSION_LMS_QUIZ_RESULT = 'LMS_QUIZ_RESULT';
const PERMISSION_LMS_QUIZ_STUDENT = 'LMS_QUIZ_STUDENT';
const PERMISSION_LMS_QUIZ_VIEW = 'LMS_QUIZ_VIEW';
const PERMISSION_MANAGEMENT_REPORT_NEW_STUDENTS = 'MANAGEMENT_REPORT_NEW_STUDENTS';
const PERMISSION_MANAGEMENT_REPORT_STUDENT_SCORE_HIGHEST_LOWEST = 'MANAGEMENT_REPORT_STUDENT_SCORE_HIGHEST_LOWEST';
const PERMISSION_MANAGEMENT_REPORT_VIEW_ACCESS_LOG = 'MANAGEMENT_REPORT_VIEW_ACCESS_LOG';
const PERMISSION_MANAGEMENT_REPORT_VIEW_ELECTIVES_ATTENDANCE = 'MANAGEMENT_REPORT_VIEW_ELECTIVES_ATTENDANCE';
const PERMISSION_MANAGEMENT_REPORT_VIEW_ELECTIVES_REGISTRATION = 'MANAGEMENT_REPORT_VIEW_ELECTIVES_REGISTRATION';
const PERMISSION_MANAGEMENT_REPORT_VIEW_GRADE_PASS_REPORT = 'MANAGEMENT_REPORT_VIEW_GRADE_PASS_REPORT';
const PERMISSION_MANAGEMENT_REPORT_VIEW_LEARNING_JOURNEY = 'MANAGEMENT_REPORT_VIEW_LEARNING_JOURNEY';
const PERMISSION_MANAGEMENT_REPORT_VIEW_LEGGER = 'MANAGEMENT_REPORT_VIEW_LEGGER';
const PERMISSION_MANAGEMENT_REPORT_VIEW_LIST_OF_USERNAME = 'MANAGEMENT_REPORT_VIEW_LIST_OF_USERNAME';
const PERMISSION_MANAGEMENT_REPORT_VIEW_LMS_REPORT = 'MANAGEMENT_REPORT_VIEW_LMS_REPORT';
const PERMISSION_MANAGEMENT_REPORT_VIEW_MANDARIN_REPORT = 'MANAGEMENT_REPORT_VIEW_MANDARIN_REPORT';
const PERMISSION_MANAGEMENT_REPORT_VIEW_MERIT_DEMERIT_SCORE_SUMMARY = 'MANAGEMENT_REPORT_VIEW_MERIT_DEMERIT_SCORE_SUMMARY';
const PERMISSION_MANAGEMENT_REPORT_VIEW_PENDING_INPUT_SCORE = 'MANAGEMENT_REPORT_VIEW_PENDING_INPUT_SCORE';
const PERMISSION_MANAGEMENT_REPORT_VIEW_RECAP_MERIT_DEMERIT = 'MANAGEMENT_REPORT_VIEW_RECAP_MERIT_DEMERIT';
const PERMISSION_MANAGEMENT_REPORT_VIEW_RECAP_STUDENT_SCORE = 'MANAGEMENT_REPORT_VIEW_RECAP_STUDENT_SCORE';
const PERMISSION_MANAGEMENT_REPORT_VIEW_RSVP_PARTICIPANT = 'MANAGEMENT_REPORT_VIEW_RSVP_PARTICIPANT';
const PERMISSION_MANAGEMENT_REPORT_VIEW_SCHOOL_FEE_REPORT = 'MANAGEMENT_REPORT_VIEW_SCHOOL_FEE_REPORT';
const PERMISSION_MANAGEMENT_REPORT_VIEW_SCORE_COMPETENCIES = 'MANAGEMENT_REPORT_VIEW_SCORE_COMPETENCIES';
const PERMISSION_MANAGEMENT_REPORT_VIEW_STAFF_LIST_OF_USERNAME = 'MANAGEMENT_REPORT_VIEW_STAFF_LIST_OF_USERNAME';
const PERMISSION_MANAGEMENT_REPORT_VIEW_STUDENT_ACHIEVEMENT_REPORT = 'MANAGEMENT_REPORT_VIEW_STUDENT_ACHIEVEMENT_REPORT';
const PERMISSION_MANAGEMENT_REPORT_VIEW_STUDENT_ATTENDANCE = 'MANAGEMENT_REPORT_VIEW_STUDENT_ATTENDANCE';
const PERMISSION_MANAGEMENT_REPORT_VIEW_STUDENT_ATTENDANCE_SUMMARY = 'MANAGEMENT_REPORT_VIEW_STUDENT_ATTENDANCE_SUMMARY';
const PERMISSION_MANAGEMENT_REPORT_VIEW_STUDENT_INTERNSHIP_REPORT = 'MANAGEMENT_REPORT_VIEW_STUDENT_INTERNSHIP_REPORT';
const PERMISSION_MANAGEMENT_REPORT_VIEW_STUDENT_LIST_OF_USERNAME = 'MANAGEMENT_REPORT_VIEW_STUDENT_LIST_OF_USERNAME';
const PERMISSION_MANAGEMENT_REPORT_VIEW_SURVEY_REPORT = 'MANAGEMENT_REPORT_VIEW_SURVEY_REPORT';
const PERMISSION_MANAGEMENT_REPORT_VIEW_TEACHER_ACHIEVEMENT_REPORT = 'MANAGEMENT_REPORT_VIEW_TEACHER_ACHIEVEMENT_REPORT';
const PERMISSION_MANAGEMENT_REPORT_VIEW_TEACHER_SKILL_REPORT = 'MANAGEMENT_REPORT_VIEW_TEACHER_SKILL_REPORT';
const PERMISSION_MANAGEMENT_REPORT_VIEW_TOTAL_STUDENT = 'MANAGEMENT_REPORT_VIEW_TOTAL_STUDENT';
const PERMISSION_MANAGEMENT_REPORT_VIEW_UNREGISTERED_EXCUL = 'MANAGEMENT_REPORT_VIEW_UNREGISTERED_EXCUL';
const PERMISSION_MANAGEMENT_REPORT_VIEW_UNSUBMITTED_SCORE = 'MANAGEMENT_REPORT_VIEW_UNSUBMITTED_SCORE';
const PERMISSION_MAPPING_REPORT_ADD = 'MAPPING_REPORT_ADD';
const PERMISSION_MAPPING_REPORT_DELETE = 'MAPPING_REPORT_DELETE';
const PERMISSION_MAPPING_REPORT_EDIT = 'MAPPING_REPORT_EDIT';
const PERMISSION_MAPPING_REPORT_VIEW = 'MAPPING_REPORT_VIEW';
const PERMISSION_MASTER_STORE_BOOK_ADD = 'MASTER_STORE_BOOK_ADD';
const PERMISSION_MASTER_STORE_BOOK_DELETE = 'MASTER_STORE_BOOK_DELETE';
const PERMISSION_MASTER_STORE_BOOK_EDIT = 'MASTER_STORE_BOOK_EDIT';
const PERMISSION_MASTER_STORE_BOOK_VIEW = 'MASTER_STORE_BOOK_VIEW';
const PERMISSION_MASTER_STORE_OTHERS_ADD = 'MASTER_STORE_OTHERS_ADD';
const PERMISSION_MASTER_STORE_OTHERS_DELETE = 'MASTER_STORE_OTHERS_DELETE';
const PERMISSION_MASTER_STORE_OTHERS_EDIT = 'MASTER_STORE_OTHERS_EDIT';
const PERMISSION_MASTER_STORE_OTHERS_VIEW = 'MASTER_STORE_OTHERS_VIEW';
const PERMISSION_MASTER_STORE_STATIONERY_ADD = 'MASTER_STORE_STATIONERY_ADD';
const PERMISSION_MASTER_STORE_STATIONERY_DELETE = 'MASTER_STORE_STATIONERY_DELETE';
const PERMISSION_MASTER_STORE_STATIONERY_EDIT = 'MASTER_STORE_STATIONERY_EDIT';
const PERMISSION_MASTER_STORE_STATIONERY_VIEW = 'MASTER_STORE_STATIONERY_VIEW';
const PERMISSION_MASTER_STORE_UNIFORM_ADD = 'MASTER_STORE_UNIFORM_ADD';
const PERMISSION_MASTER_STORE_UNIFORM_DELETE = 'MASTER_STORE_UNIFORM_DELETE';
const PERMISSION_MASTER_STORE_UNIFORM_EDIT = 'MASTER_STORE_UNIFORM_EDIT';
const PERMISSION_MASTER_STORE_UNIFORM_VIEW = 'MASTER_STORE_UNIFORM_VIEW';
const PERMISSION_MASTER_STORE_VIEW = 'MASTER_STORE_VIEW';
const PERMISSION_MASTER_SUBJECT_ADD = 'MASTER_SUBJECT_ADD';
const PERMISSION_MASTER_SUBJECT_ADD_EXISTING = 'MASTER_SUBJECT_ADD_EXISTING';
const PERMISSION_MASTER_SUBJECT_DELETE = 'MASTER_SUBJECT_DELETE';
const PERMISSION_MASTER_SUBJECT_EDIT = 'MASTER_SUBJECT_EDIT';
const PERMISSION_MASTER_SUBJECT_VIEW = 'MASTER_SUBJECT_VIEW';
const PERMISSION_MASTER_CATEGORY_ADD = 'MASTER_CATEGORY_ADD';
const PERMISSION_MASTER_CATEGORY_EDIT = 'MASTER_CATEGORY_EDIT';
const PERMISSION_MASTER_CATEGORY_DELETE = 'MASTER_CATEGORY_DELETE';
const PERMISSION_MASTER_CATEGORY_VIEW = 'MASTER_CATEGORY_VIEW';
const PERMISSION_MASTER_COACH_ADD = 'MASTER_COACH_ADD';
const PERMISSION_MASTER_COACH_PROFILE_VIEW = 'MASTER_COACH_PROFILE_VIEW';
const PERMISSION_MASTER_COACH_VIEW = 'MASTER_COACH_VIEW';
const PERMISSION_MASTER_EXTRACURRICULAR_ADD = 'MASTER_EXTRACURRICULAR_ADD';
const PERMISSION_MASTER_EXTRACURRICULAR_VIEW = 'MASTER_EXTRACURRICULAR_VIEW';
const PERMISSION_MASTER_EXTRACURRICULAR_EXPORT_EXCEL = 'MASTER_EXTRACURRICULAR_EXPORT_EXCEL';
const PERMISSION_MASTER_EXTRACURRICULAR_UPLOAD = 'MASTER_EXTRACURRICULAR_UPLOAD';
const PERMISSION_MASTER_EXTRACURRICULAR_COPY_EXISTING = 'MASTER_EXTRACURRICULAR_COPY_EXISTING';
const PERMISSION_MASTER_EXTRACURRICULAR_DELETE = 'MASTER_EXTRACURRICULAR_DELETE';
const PERMISSION_MASTER_EXTRACURRICULAR_EDIT = 'MASTER_EXTRACURRICULAR_EDIT';
const PERMISSION_EXTRACURRICULAR_RULE_VIEW = 'EXTRACURRICULAR_RULE_VIEW';
const PERMISSION_EXTRACURRICULAR_RULE_ADD = 'EXTRACURRICULAR_RULE_ADD';
const PERMISSION_EXTRACURRICULAR_RULE_EDIT = 'EXTRACURRICULAR_RULE_EDIT';
const PERMISSION_EXTRACURRICULAR_RULE_DELETE = 'EXTRACURRICULAR_RULE_DELETE';
const PERMISSION_EXTRACURRICULAR_RULE_CHANGE_STATUS = 'EXTRACURRICULAR_RULE_CHANGE_STATUS';
const PERMISSION_EXTRACURRICULAR_ATTENDANCE_VIEW = 'EXTRACURRICULAR_ATTENDANCE_VIEW';
const PERMISSION_EXTRACURRICULAR_ATTENDANCE_ENTRY = 'EXTRACURRICULAR_ATTENDANCE_ENTRY';
const PERMISSION_EXTRACURRICULAR_ATTENDANCE_EDIT = 'EXTRACURRICULAR_ATTENDANCE_EDIT';
const PERMISSION_EXTRACURRICULAR_ATTENDANCE_DELETE = 'EXTRACURRICULAR_ATTENDANCE_DELETE';
const PERMISSION_EXTRACURRICULAR_ATTENDANCE_UPLOAD = 'EXTRACURRICULAR_ATTENDANCE_UPLOAD';
const PERMISSION_OPEN_REPORT_CARD_PARENT = 'OPEN_REPORT_CARD_PARENT';
const PERMISSION_OTHER_FEE_CATEGORY_ADD = 'OTHER_FEE_CATEGORY_ADD';
const PERMISSION_OTHER_FEE_CATEGORY_DELETE = 'OTHER_FEE_CATEGORY_DELETE';
const PERMISSION_OTHER_FEE_CATEGORY_EDIT = 'OTHER_FEE_CATEGORY_EDIT';
const PERMISSION_OTHER_FEE_DETAILS_VIEW = 'OTHER_FEE_DETAILS_VIEW';
const PERMISSION_OTHER_FEE_SETTING = 'OTHER_FEE_SETTING';
const PERMISSION_PATHWAY_ADD = 'PATHWAY_ADD';
const PERMISSION_PATHWAY_EDIT = 'PATHWAY_EDIT';
const PERMISSION_PATHWAY_MAPPING_ADD = 'PATHWAY_MAPPING_ADD';
const PERMISSION_PATHWAY_MAPPING_EDIT = 'PATHWAY_MAPPING_EDIT';
const PERMISSION_PATHWAY_MAPPING_REMOVE = 'PATHWAY_MAPPING_REMOVE';
const PERMISSION_PATHWAY_MAPPING_VIEW = 'PATHWAY_MAPPING_VIEW';
const PERMISSION_PATHWAY_REMOVE = 'PATHWAY_REMOVE';
const PERMISSION_PATHWAY_VIEW = 'PATHWAY_VIEW';
const PERMISSION_PERIOD_ADD = 'PERIOD_ADD';
const PERMISSION_PERIOD_EDIT = 'PERIOD_EDIT';
const PERMISSION_PERIOD_REMOVE = 'PERIOD_REMOVE';
const PERMISSION_PERIOD_SETUP_ADD = 'PERIOD_SETUP_ADD';
const PERMISSION_PERIOD_SETUP_DELETE = 'PERIOD_SETUP_DELETE';
const PERMISSION_PERIOD_SETUP_EDIT = 'PERIOD_SETUP_EDIT';
const PERMISSION_PERIOD_SETUP_VIEW = 'PERIOD_SETUP_VIEW';
const PERMISSION_PERIOD_VIEW = 'PERIOD_VIEW';
const PERMISSION_PERSONNEL_DATA_ACHIEVEMENT_ADD = 'PERSONNEL_DATA_ACHIEVEMENT_ADD';
const PERMISSION_PERSONNEL_DATA_ACHIEVEMENT_EDIT = 'PERSONNEL_DATA_ACHIEVEMENT_EDIT';
const PERMISSION_PERSONNEL_DATA_ACHIEVEMENT_VIEW = 'PERSONNEL_DATA_ACHIEVEMENT_VIEW';
const PERMISSION_PERSONNEL_DATA_DIGITAL_SIGNATURE_VIEW = 'PERSONNEL_DATA_DIGITAL_SIGNATURE_VIEW';
const PERMISSION_PERSONNEL_DATA_EDUCATION_ADD = 'PERSONNEL_DATA_EDUCATION_ADD';
const PERMISSION_PERSONNEL_DATA_EDUCATION_EDIT = 'PERSONNEL_DATA_EDUCATION_EDIT';
const PERMISSION_PERSONNEL_DATA_EDUCATION_VIEW = 'PERSONNEL_DATA_EDUCATION_VIEW';
const PERMISSION_PERSONNEL_DATA_EMPLOYMENT_ADD = 'PERSONNEL_DATA_EMPLOYMENT_ADD';
const PERMISSION_PERSONNEL_DATA_EMPLOYMENT_EDIT = 'PERSONNEL_DATA_EMPLOYMENT_EDIT';
const PERMISSION_PERSONNEL_DATA_EMPLOYMENT_VIEW = 'PERSONNEL_DATA_EMPLOYMENT_VIEW';
const PERMISSION_PERSONNEL_DATA_INFORMATION_EDIT = 'PERSONNEL_DATA_INFORMATION_EDIT';
const PERMISSION_PERSONNEL_DATA_INFORMATION_VIEW = 'PERSONNEL_DATA_INFORMATION_VIEW';
const PERMISSION_PERSONNEL_DATA_SKILL_ADD = 'PERSONNEL_DATA_SKILL_ADD';
const PERMISSION_PERSONNEL_DATA_SKILL_EDIT = 'PERSONNEL_DATA_SKILL_EDIT';
const PERMISSION_PERSONNEL_DATA_SKILL_VIEW = 'PERSONNEL_DATA_SKILL_VIEW';
const PERMISSION_PERSONNEL_DATA_WORKING_EXPERIENCE_ADD = 'PERSONNEL_DATA_WORKING_EXPERIENCE_ADD';
const PERMISSION_PERSONNEL_DATA_WORKING_EXPERIENCE_EDIT = 'PERSONNEL_DATA_WORKING_EXPERIENCE_EDIT';
const PERMISSION_PERSONNEL_DATA_WORKING_EXPERIENCE_VIEW = 'PERSONNEL_DATA_WORKING_EXPERIENCE_VIEW';
const PERMISSION_PERSONNEL_MY_PROFILE_ACHIEVEMENT_ADD = 'PERSONNEL_MY_PROFILE_ACHIEVEMENT_ADD';
const PERMISSION_PERSONNEL_MY_PROFILE_ACHIEVEMENT_EDIT = 'PERSONNEL_MY_PROFILE_ACHIEVEMENT_EDIT';
const PERMISSION_PERSONNEL_MY_PROFILE_ACHIEVEMENT_VIEW = 'PERSONNEL_MY_PROFILE_ACHIEVEMENT_VIEW';
const PERMISSION_PERSONNEL_MY_PROFILE_DIGITAL_SIGNATURE_VIEW = 'PERSONNEL_MY_PROFILE_DIGITAL_SIGNATURE_VIEW';
const PERMISSION_PERSONNEL_MY_PROFILE_EDUCATION_ADD = 'PERSONNEL_MY_PROFILE_EDUCATION_ADD';
const PERMISSION_PERSONNEL_MY_PROFILE_EDUCATION_EDIT = 'PERSONNEL_MY_PROFILE_EDUCATION_EDIT';
const PERMISSION_PERSONNEL_MY_PROFILE_EDUCATION_VIEW = 'PERSONNEL_MY_PROFILE_EDUCATION_VIEW';
const PERMISSION_PERSONNEL_MY_PROFILE_EMPLOYMENT_ADD = 'PERSONNEL_MY_PROFILE_EMPLOYMENT_ADD';
const PERMISSION_PERSONNEL_MY_PROFILE_EMPLOYMENT_EDIT = 'PERSONNEL_MY_PROFILE_EMPLOYMENT_EDIT';
const PERMISSION_PERSONNEL_MY_PROFILE_EMPLOYMENT_VIEW = 'PERSONNEL_MY_PROFILE_EMPLOYMENT_VIEW';
const PERMISSION_PERSONNEL_MY_PROFILE_INFORMATION_EDIT = 'PERSONNEL_MY_PROFILE_INFORMATION_EDIT';
const PERMISSION_PERSONNEL_MY_PROFILE_INFORMATION_VIEW = 'PERSONNEL_MY_PROFILE_INFORMATION_VIEW';
const PERMISSION_PERSONNEL_MY_PROFILE_SKILL_ADD = 'PERSONNEL_MY_PROFILE_SKILL_ADD';
const PERMISSION_PERSONNEL_MY_PROFILE_SKILL_EDIT = 'PERSONNEL_MY_PROFILE_SKILL_EDIT';
const PERMISSION_PERSONNEL_MY_PROFILE_SKILL_VIEW = 'PERSONNEL_MY_PROFILE_SKILL_VIEW';
const PERMISSION_PERSONNEL_MY_PROFILE_WORKING_EXPERIENCE_ADD = 'PERSONNEL_MY_PROFILE_WORKING_EXPERIENCE_ADD';
const PERMISSION_PERSONNEL_MY_PROFILE_WORKING_EXPERIENCE_EDIT = 'PERSONNEL_MY_PROFILE_WORKING_EXPERIENCE_EDIT';
const PERMISSION_PERSONNEL_MY_PROFILE_WORKING_EXPERIENCE_VIEW = 'PERSONNEL_MY_PROFILE_WORKING_EXPERIENCE_VIEW';
const PERMISSION_PERSONNEL_ADD = 'PERSONNEL_ADD';
const PERMISSION_PERSONNEL_LIST_VIEW = 'PERSONNEL_LIST_VIEW';
const PERMISSION_POLICIES_VIEW = 'POLICIES_VIEW';
const PERMISSION_PORTFOLIO_ADD = 'PORTFOLIO_ADD';
const PERMISSION_PORTFOLIO_DELETE = 'PORTFOLIO_DELETE';
const PERMISSION_PORTFOLIO_EDIT = 'PORTFOLIO_EDIT';
const PERMISSION_PORTFOLIO_PARENT_VIEW = 'PORTFOLIO_PARENT_VIEW';
const PERMISSION_PORTFOLIO_VIEW = 'PORTFOLIO_VIEW';
const PERMISSION_PRIVATE_MESSAGE_COMPOSE = 'PRIVATE_MESSAGE_COMPOSE';
const PERMISSION_PRIVATE_MESSAGE_REPLY = 'PRIVATE_MESSAGE_REPLY';
const PERMISSION_PRIVATE_MESSAGE_SUPPORT = 'PRIVATE_MESSAGE_SUPPORT';
const PERMISSION_PRIVATE_MESSAGE_VIEW = 'PRIVATE_MESSAGE_VIEW';
const PERMISSION_PROGRESS_REPORT_DETAIL = 'PROGRESS_REPORT_DETAIL';
const PERMISSION_PROGRESS_REPORT_DETAIL_REMEDIAL = 'PROGRESS_REPORT_DETAIL_REMEDIAL';
const PERMISSION_PROGRESS_REPORTS_ADD_STUDENT_COUNSELING = 'PROGRESS_REPORTS_ADD_STUDENT_COUNSELING';
const PERMISSION_PROGRESS_REPORTS_DELETE_STUDENT_COUNSELING = 'PROGRESS_REPORTS_DELETE_STUDENT_COUNSELING';
const PERMISSION_PROGRESS_REPORTS_EDIT_STUDENT_COUNSELING = 'PROGRESS_REPORTS_EDIT_STUDENT_COUNSELING';
const PERMISSION_PROGRESS_REPORT_SUMMARY_COMPONENT = 'PROGRESS_REPORT_SUMMARY_COMPONENT';
const PERMISSION_PROGRESS_REPORT_SUMMARY_SUBCOMPONENT = 'PROGRESS_REPORT_SUMMARY_SUBCOMPONENT';
const PERMISSION_PROGRESS_REPORTS_VIEW_STUDENT_COUNSELING = 'PROGRESS_REPORTS_VIEW_STUDENT_COUNSELING';
const PERMISSION_PROGRESS_REPORT_VIEW = 'PROGRESS_REPORT_VIEW';
const PERMISSION_PTC_SESSION_ADD = 'PTC_SESSION_ADD';
const PERMISSION_PTC_SESSION_DELETE = 'PTC_SESSION_DELETE';
const PERMISSION_PTC_SESSION_EDIT = 'PTC_SESSION_EDIT';
const PERMISSION_PTC_SESSION_PARENT_VIEW = 'PTC_SESSION_PARENT_VIEW';
const PERMISSION_PTC_SESSION_TEACHER_VIEW = 'PTC_SESSION_TEACHER_VIEW';
const PERMISSION_PTC_SESSION_VIEW = 'PTC_SESSION_VIEW';
const PERMISSION_PUBLISH_DATE_ADD = 'PUBLISH_DATE_ADD';
const PERMISSION_PUBLISH_DATE_DELETE = 'PUBLISH_DATE_DELETE';
const PERMISSION_PUBLISH_DATE_EDIT = 'PUBLISH_DATE_EDIT';
const PERMISSION_PUBLISH_DATE_VIEW = 'PUBLISH_DATE_VIEW';
const PERMISSION_PURCHASE_APPROVAL_EXPORT = 'PURCHASE_APPROVAL_EXPORT';
const PERMISSION_PURCHASE_APPROVAL_REJECT_APPROVE = 'PURCHASE_APPROVAL_REJECT_APPROVE';
const PERMISSION_PURCHASE_APPROVAL_VIEW = 'PURCHASE_APPROVAL_VIEW';
const PERMISSION_PURCHASE_ORDER_EXPORT = 'PURCHASE_ORDER_EXPORT';
const PERMISSION_PURCHASE_ORDER_STATUS = 'PURCHASE_ORDER_STATUS';
const PERMISSION_PURCHASE_ORDER_VIEW = 'PURCHASE_ORDER_VIEW';
const PERMISSION_PURCHASE_REQUISITION_ADD = 'PURCHASE_REQUISITION_ADD';
const PERMISSION_PURCHASE_REQUISITION_DELETE = 'PURCHASE_REQUISITION_DELETE';
const PERMISSION_PURCHASE_REQUISITION_EDIT = 'PURCHASE_REQUISITION_EDIT';
const PERMISSION_PURCHASE_REQUISITION_EXPORT = 'PURCHASE_REQUISITION_EXPORT';
const PERMISSION_PURCHASE_REQUISITION_SEND_APPROVAL = 'PURCHASE_REQUISITION_SEND_APPROVAL';
const PERMISSION_PURCHASE_REQUISITION_VIEW = 'PURCHASE_REQUISITION_VIEW';
const PERMISSION_REPORT_ADDITIONAL_CATEGORY_ADD = 'REPORT_ADDITIONAL_CATEGORY_ADD';
const PERMISSION_REPORT_ADDITIONAL_CATEGORY_DELETE = 'REPORT_ADDITIONAL_CATEGORY_DELETE';
const PERMISSION_REPORT_ADDITIONAL_CATEGORY_EDIT = 'REPORT_ADDITIONAL_CATEGORY_EDIT';
const PERMISSION_REPORT_ADDITIONAL_CATEGORY_VIEW = 'REPORT_ADDITIONAL_CATEGORY_VIEW';
const PERMISSION_REPORT_ADDITIONAL_DATA_VIEW = 'REPORT_ADDITIONAL_DATA_VIEW';
const PERMISSION_REPORT_ADDITIONAL_DETAIL_ADD = 'REPORT_ADDITIONAL_DETAIL_ADD';
const PERMISSION_REPORT_ADDITIONAL_DETAIL_DELETE = 'REPORT_ADDITIONAL_DETAIL_DELETE';
const PERMISSION_REPORT_ADDITIONAL_DETAIL_EDIT = 'REPORT_ADDITIONAL_DETAIL_EDIT';
const PERMISSION_REPORT_ADDITIONAL_DETAIL_VIEW = 'REPORT_ADDITIONAL_DETAIL_VIEW';
const PERMISSION_REPORT_CARD_SETUP_ADD = 'REPORT_CARD_SETUP_ADD';
const PERMISSION_REPORT_CARD_SETUP_VIEW = 'REPORT_CARD_SETUP_VIEW';
const PERMISSION_REPORT_CARD_VIEW = 'REPORT_CARD_VIEW';
const PERMISSION_REQUEST_LIST_EXPORT = 'REQUEST_LIST_EXPORT';
const PERMISSION_REQUEST_LIST_PURCHASE_ALL = 'REQUEST_LIST_PURCHASE_ALL';
const PERMISSION_REQUEST_LIST_PURCHASE_DELIVERED = 'REQUEST_LIST_PURCHASE_DELIVERED';
const PERMISSION_REQUEST_LIST_VIEW = 'REQUEST_LIST_VIEW';
const PERMISSION_ROLE_ADD = 'ROLE_ADD';
const PERMISSION_ROLE_EDIT = 'ROLE_EDIT';
const PERMISSION_ROLE_REMOVE = 'ROLE_REMOVE';
const PERMISSION_ROLE_TASK_ADD = 'ROLE_TASK_ADD';
const PERMISSION_ROLE_TASK_DELETE = 'ROLE_TASK_DELETE';
const PERMISSION_ROLE_TASK_EDIT = 'ROLE_TASK_EDIT';
const PERMISSION_ROLE_TASK_VIEW = 'ROLE_TASK_VIEW';
const PERMISSION_ROLE_VIEW = 'ROLE_VIEW';
const PERMISSION_RSVP_ADD = 'RSVP_ADD';
const PERMISSION_RSVP_AS_APPROVER_VIEW = 'RSVP_AS_APPROVER_VIEW';
const PERMISSION_RSVP_DELETE = 'RSVP_DELETE';
const PERMISSION_RSVP_EDIT = 'RSVP_EDIT';
const PERMISSION_RSVP_VIEW = 'RSVP_VIEW';
const PERMISSION_SCHOOL_CALENDAR_VIEW = 'SCHOOL_CALENDAR_VIEW';
const PERMISSION_SCHOOL_FEE_APPROVAL = 'SCHOOL_FEE_APPROVAL';
const PERMISSION_SCHOOL_FEE_PARENT_VIEW = 'SCHOOL_FEE_PARENT_VIEW';
const PERMISSION_SCHOOL_FEE_TRANSACTION = 'SCHOOL_FEE_TRANSACTION';
const PERMISSION_SCHOOL_INFO_VIEW = 'SCHOOL_INFO_VIEW';
const PERMISSION_SCHOOL_LEVEL_ADD = 'SCHOOL_LEVEL_ADD';
const PERMISSION_SCHOOL_LEVEL_EDIT = 'SCHOOL_LEVEL_EDIT';
const PERMISSION_SCHOOL_LEVEL_REMOVE = 'SCHOOL_LEVEL_REMOVE';
const PERMISSION_SCHOOL_LEVEL_VIEW = 'SCHOOL_LEVEL_VIEW';
const PERMISSION_SCHOOL_LOCATION_ADD = 'SCHOOL_LOCATION_ADD';
const PERMISSION_SCHOOL_LOCATION_DELETE = 'SCHOOL_LOCATION_DELETE';
const PERMISSION_SCHOOL_LOCATION_EDIT = 'SCHOOL_LOCATION_EDIT';
const PERMISSION_SCHOOL_LOCATION_VIEW = 'SCHOOL_LOCATION_VIEW';
const PERMISSION_SCHOOL_SCHEDULE_ADD = 'SCHOOL_SCHEDULE_ADD';
const PERMISSION_SCHOOL_SCHEDULE_DELETE = 'SCHOOL_SCHEDULE_DELETE';
const PERMISSION_SCHOOL_SCHEDULE_EDIT = 'SCHOOL_SCHEDULE_EDIT';
const PERMISSION_SCHOOL_SCHEDULE_VIEW = 'SCHOOL_SCHEDULE_VIEW';
const PERMISSION_SCHOOL_STORE_BOOK_ORDER = 'SCHOOL_STORE_BOOK_ORDER';
const PERMISSION_SCHOOL_STORE_BOOK_VIEW = 'SCHOOL_STORE_BOOK_VIEW';
const PERMISSION_SCHOOL_STORE_CART_CHECKOUT = 'SCHOOL_STORE_CART_CHECKOUT';
const PERMISSION_SCHOOL_STORE_CART_PAYMENT = 'SCHOOL_STORE_CART_PAYMENT';
const PERMISSION_SCHOOL_STORE_CART_VIEW = 'SCHOOL_STORE_CART_VIEW';
const PERMISSION_SCHOOL_STORE_ORDER_HISTORY_DETAIL = 'SCHOOL_STORE_ORDER_HISTORY_DETAIL';
const PERMISSION_SCHOOL_STORE_ORDER_HISTORY_VIEW = 'SCHOOL_STORE_ORDER_HISTORY_VIEW';
const PERMISSION_SCHOOL_STORE_OTHERS_ORDER = 'SCHOOL_STORE_OTHERS_ORDER';
const PERMISSION_SCHOOL_STORE_OTHERS_VIEW = 'SCHOOL_STORE_OTHERS_VIEW';
const PERMISSION_SCHOOL_STORE_STATIONERY_ORDER = 'SCHOOL_STORE_STATIONERY_ORDER';
const PERMISSION_SCHOOL_STORE_STATIONERY_VIEW = 'SCHOOL_STORE_STATIONERY_VIEW';
const PERMISSION_SCHOOL_STORE_UNIFORM_ORDER = 'SCHOOL_STORE_UNIFORM_ORDER';
const PERMISSION_SCHOOL_STORE_UNIFORM_VIEW = 'SCHOOL_STORE_UNIFORM_VIEW';
const PERMISSION_SCHOOL_STORE_VIEW = 'SCHOOL_STORE_VIEW';
const PERMISSION_SCORING_CHARACTER_VALUE_SCORE_INPUT = 'SCORING_CHARACTER_VALUE_SCORE_INPUT';
const PERMISSION_SCORING_ELECTIVES_SCORE_INPUT = 'SCORING_ELECTIVES_SCORE_INPUT';
const PERMISSION_SCORING_MASTER_PREDICATE_VIEW = 'SCORING_MASTER_PREDICATE_VIEW';
const PERMISSION_SCORING_MERIT_DEMERIT_CATEGORY_VIEW = 'SCORING_MERIT_DEMERIT_CATEGORY_VIEW';
const PERMISSION_SCORING_MERIT_DEMERIT_CATEGORY_ADD = 'SCORING_MERIT_DEMERIT_CATEGORY_ADD';
const PERMISSION_SCORING_MERIT_DEMERIT_CATEGORY_EDIT = 'SCORING_MERIT_DEMERIT_CATEGORY_EDIT';
const PERMISSION_SCORING_MERIT_DEMERIT_CATEGORY_ADD_EXISTING = 'SCORING_MERIT_DEMERIT_CATEGORY_ADD_EXISTING';
const PERMISSION_SCORING_MERIT_DEMERIT_CATEGORY_DELETE = 'SCORING_MERIT_DEMERIT_CATEGORY_DELETE';
const PERMISSION_SCORING_MERIT_DEMERIT_VIEW = 'SCORING_MERIT_DEMERIT_VIEW';
const PERMISSION_SCORING_OVERRIDE_SCORE_APPROVAL_VIEW = 'SCORING_OVERRIDE_SCORE_APPROVAL_VIEW';
const PERMISSION_SCORING_OVERRIDE_SCORE_VIEW = 'SCORING_OVERRIDE_SCORE_VIEW';
const PERMISSION_SCORING_SETTING = 'SCORING_SETTING';
const PERMISSION_SCORING_STUDENT_DAILY_OBSERVATION_EDIT = 'SCORING_STUDENT_DAILY_OBSERVATION_EDIT';
const PERMISSION_SCORING_STUDENT_DAILY_OBSERVATION_INPUT = 'SCORING_STUDENT_DAILY_OBSERVATION_INPUT';
const PERMISSION_SCORING_STUDENT_DAILY_OBSERVATION_VIEW = 'SCORING_STUDENT_DAILY_OBSERVATION_VIEW';
const PERMISSION_SCORING_STUDENT_SCORE_APPROVAL = 'SCORING_STUDENT_SCORE_APPROVAL';
const PERMISSION_SCORING_STUDENT_SCORE_EDIT_COMPETENCIES = 'SCORING_STUDENT_SCORE_EDIT_COMPETENCIES';
const PERMISSION_SCORING_STUDENT_SCORE_EDIT_COMPETENCIES_DESCRIPTION = 'SCORING_STUDENT_SCORE_EDIT_COMPETENCIES_DESCRIPTION';
const PERMISSION_SCORING_STUDENT_SCORE_EDIT_COMPETENCIES_WEIGHT = 'SCORING_STUDENT_SCORE_EDIT_COMPETENCIES_WEIGHT';
const PERMISSION_SCORING_STUDENT_SCORE_EXCLUDE_SCORE = 'SCORING_STUDENT_SCORE_EXCLUDE_SCORE';
const PERMISSION_SCORING_STUDENT_SCORE_EXPORT_EXCEL = 'SCORING_STUDENT_SCORE_EXPORT_EXCEL';
const PERMISSION_SCORING_STUDENT_SCORE_INPUT = 'SCORING_STUDENT_SCORE_INPUT';
const PERMISSION_SCORING_STUDENT_SCORE_INPUT_ALL = 'SCORING_STUDENT_SCORE_INPUT_ALL';
const PERMISSION_SCORING_STUDENT_SCORE_OVERRIDE_DEADLINE = 'SCORING_STUDENT_SCORE_OVERRIDE_DEADLINE';
const PERMISSION_SCORING_STUDENT_SCORE_UPLOAD = 'SCORING_STUDENT_SCORE_UPLOAD';
const PERMISSION_SCORING_STUDENT_SCORE_VIEW = 'SCORING_STUDENT_SCORE_VIEW';
const PERMISSION_SCORING_TEACHER_COMMENT_BY_COMPETENCIES_VIEW = 'SCORING_TEACHER_COMMENT_BY_COMPETENCIES_VIEW';
const PERMISSION_SCORING_TEACHER_COMMENT_BY_STUDENT_VIEW = 'SCORING_TEACHER_COMMENT_BY_STUDENT_VIEW';
const PERMISSION_SCORING_TEACHER_COMMENT_BY_SUBJECT_VIEW = 'SCORING_TEACHER_COMMENT_BY_SUBJECT_VIEW';
const PERMISSION_SCORING_TEACHER_COMMENT_EDIT = 'SCORING_TEACHER_COMMENT_EDIT';
const PERMISSION_SCORING_TEACHER_COMMENT_INPUT = 'SCORING_TEACHER_COMMENT_INPUT';
const PERMISSION_SCORING_TEACHER_COMMENT_VIEW = 'SCORING_TEACHER_COMMENT_VIEW';
const PERMISSION_SESSION_ADD = 'SESSION_ADD';
const PERMISSION_SESSION_ADD_EXISTING = 'SESSION_ADD_EXISTING';
const PERMISSION_SESSION_DELETE = 'SESSION_DELETE';
const PERMISSION_SESSION_EDIT = 'SESSION_EDIT';
const PERMISSION_SESSION_VIEW = 'SESSION_VIEW';
const PERMISSION_SETTING_SCHOOL_FEE = 'SETTING_SCHOOL_FEE';
const PERMISSION_SPECIAL_SUBJECT_ALLOCATION_ADD = 'SPECIAL_SUBJECT_ALLOCATION_ADD';
const PERMISSION_SPECIAL_SUBJECT_ALLOCATION_DELETE = 'SPECIAL_SUBJECT_ALLOCATION_DELETE';
const PERMISSION_SPECIAL_SUBJECT_ALLOCATION_EDIT = 'SPECIAL_SUBJECT_ALLOCATION_EDIT';
const PERMISSION_SPECIAL_SUBJECT_ALLOCATION_VIEW = 'SPECIAL_SUBJECT_ALLOCATION_VIEW';
const PERMISSION_STUDENT_ACHIEVEMENT_ADD = 'STUDENT_ACHIEVEMENT_ADD';
const PERMISSION_STUDENT_ACHIEVEMENT_DELETE = 'STUDENT_ACHIEVEMENT_DELETE';
const PERMISSION_STUDENT_ACHIEVEMENT_EDIT = 'STUDENT_ACHIEVEMENT_EDIT';
const PERMISSION_STUDENT_ACHIEVEMENT_VIEW = 'STUDENT_ACHIEVEMENT_VIEW';
const PERMISSION_STUDENT_ADD = 'STUDENT_ADD';
const PERMISSION_STUDENT_ADDITIONAL_DATA_VIEW = 'STUDENT_ADDITIONAL_DATA_VIEW';
const PERMISSION_STUDENT_ATTENDANCE_VIEW = 'STUDENT_ATTENDANCE_VIEW';
const PERMISSION_STUDENT_CALENDAR_VIEW = 'STUDENT_CALENDAR_VIEW';
const PERMISSION_STUDENT_DATA_ACADEMIC_HISTORY_VIEW = 'STUDENT_DATA_ACADEMIC_HISTORY_VIEW';
const PERMISSION_STUDENT_DATA_ACHIEVEMENT_VIEW = 'STUDENT_DATA_ACHIEVEMENT_VIEW';
const PERMISSION_STUDENT_DATA_ADDITIONAL_DATA_VIEW = 'STUDENT_DATA_ADDITIONAL_DATA_VIEW';
const PERMISSION_STUDENT_DATA_MEDICAL_RECORD_ADD = 'STUDENT_DATA_MEDICAL_RECORD_ADD';
const PERMISSION_STUDENT_DATA_MEDICAL_RECORD_EDIT = 'STUDENT_DATA_MEDICAL_RECORD_EDIT';
const PERMISSION_STUDENT_DATA_MEDICAL_RECORD_VIEW = 'STUDENT_DATA_MEDICAL_RECORD_VIEW';
const PERMISSION_STUDENT_DATA_PARTICULARS_ADD = 'STUDENT_DATA_PARTICULARS_ADD';
const PERMISSION_STUDENT_DATA_PARTICULARS_EDIT = 'STUDENT_DATA_PARTICULARS_EDIT';
const PERMISSION_STUDENT_DATA_PARTICULARS_VIEW = 'STUDENT_DATA_PARTICULARS_VIEW';
const PERMISSION_STUDENT_DATA_PROFILE_VIEW = 'STUDENT_DATA_PROFILE_VIEW';
const PERMISSION_STUDENT_DATA_UPLOAD_STUDENT_DATA = 'STUDENT_DATA_UPLOAD_STUDENT_DATA';
const PERMISSION_STUDENT_EDIT = 'STUDENT_EDIT';
const PERMISSION_STUDENT_LIST_VIEW = 'STUDENT_LIST_VIEW';
const PERMISSION_STUDENT_BLOCK = 'STUDENT_BLOCK';
const PERMISSION_STUDENT_MEDICAL_RECORD_VIEW = 'STUDENT_MEDICAL_RECORD_VIEW';
const PERMISSION_STUDENT_MY_PROFILE_ADDITIONAL_DATA_VIEW = 'STUDENT_MY_PROFILE_ADDITIONAL_DATA_VIEW';
const PERMISSION_STUDENT_MY_PROFILE_DATA_ACADEMIC_HISTORY_VIEW = 'STUDENT_MY_PROFILE_DATA_ACADEMIC_HISTORY_VIEW';
const PERMISSION_STUDENT_MY_PROFILE_DATA_ACHIEVEMENT_VIEW = 'STUDENT_MY_PROFILE_DATA_ACHIEVEMENT_VIEW';
const PERMISSION_STUDENT_MY_PROFILE_DATA_MEDICAL_RECORD_VIEW = 'STUDENT_MY_PROFILE_DATA_MEDICAL_RECORD_VIEW';
const PERMISSION_STUDENT_MY_PROFILE_DATA_PARTICULARS_VIEW = 'STUDENT_MY_PROFILE_DATA_PARTICULARS_VIEW';
const PERMISSION_STUDENT_MY_PROFILE_DATA_PROFILE_VIEW = 'STUDENT_MY_PROFILE_DATA_PROFILE_VIEW';
const PERMISSION_STUDENT_MY_PROFILE_MEDICAL_RECORD_EDIT = 'STUDENT_MY_PROFILE_MEDICAL_RECORD_EDIT';
const PERMISSION_STUDENT_MY_PROFILE_PARTICULARS_ADD = 'STUDENT_MY_PROFILE_PARTICULARS_ADD';
const PERMISSION_STUDENT_MY_PROFILE_PARTICULARS_EDIT = 'STUDENT_MY_PROFILE_PARTICULARS_EDIT';
const PERMISSION_STUDENT_MY_PROFILE_VIEW = 'STUDENT_MY_PROFILE_VIEW';
const PERMISSION_STUDENT_MY_VIEW = 'STUDENT_MY_VIEW';
const PERMISSION_STUDENT_ORGANIZATION_HISTORY_ADD = 'STUDENT_ORGANIZATION_HISTORY_ADD';
const PERMISSION_STUDENT_ORGANIZATION_HISTORY_DELETE = 'STUDENT_ORGANIZATION_HISTORY_DELETE';
const PERMISSION_STUDENT_ORGANIZATION_HISTORY_VIEW = 'STUDENT_ORGANIZATION_HISTORY_VIEW';
const PERMISSION_STUDENT_ORGANIZATION_HISTORY_EDIT = 'STUDENT_ORGANIZATION_HISTORY_EDIT';
const PERMISSION_STUDENT_ORGANIZATION_VIEW = 'STUDENT_ORGANIZATION_VIEW';
const PERMISSION_STUDENT_OTHERS_DATA_VIEW = 'STUDENT_OTHERS_DATA_VIEW';
const PERMISSION_STUDENT_PROFILE_VIEW = 'STUDENT_PROFILE_VIEW';
const PERMISSION_STUDENT_TIMETABLE_VIEW = 'STUDENT_TIMETABLE_VIEW';
const PERMISSION_STUDENT_VIEW = 'STUDENT_VIEW';
const PERMISSION_SUBJECT_ADD = 'SUBJECT_ADD';
const PERMISSION_SUBJECT_ADD_EXISTING = 'SUBJECT_ADD_EXISTING';
const PERMISSION_SUBJECT_DELETE = 'SUBJECT_DELETE';
const PERMISSION_SUBJECT_EDIT = 'SUBJECT_EDIT';
const PERMISSION_SUBJECT_VIEW = 'SUBJECT_VIEW';
const PERMISSION_SURVEY_ADD = 'SURVEY_ADD';
const PERMISSION_SURVEY_DELETE = 'SURVEY_DELETE';
const PERMISSION_SURVEY_EDIT = 'SURVEY_EDIT';
const PERMISSION_SURVEY_VIEW = 'SURVEY_VIEW';
const PERMISSION_TEACHER_ADD = 'TEACHER_ADD';
const PERMISSION_TEACHER_ATTENDANCE_INPUT = 'TEACHER_ATTENDANCE_INPUT';
const PERMISSION_TEACHER_ATTENDANCE_VIEW = 'TEACHER_ATTENDANCE_VIEW';
const PERMISSION_TEACHER_COMMENT_VIEW_ALL = 'TEACHER_COMMENT_VIEW_ALL';
const PERMISSION_TEACHER_DELETE = 'TEACHER_DELETE';
const PERMISSION_TEACHER_EDIT = 'TEACHER_EDIT';
const PERMISSION_TEACHER_MY_PROFILE_VIEW = 'TEACHER_MY_PROFILE_VIEW';
const PERMISSION_TEACHER_PROFILE_VIEW = 'TEACHER_PROFILE_VIEW';
const PERMISSION_TEACHER_SUBJECT_ADD = 'TEACHER_SUBJECT_ADD';
const PERMISSION_TEACHER_SUBJECT_DELETE = 'TEACHER_SUBJECT_DELETE';
const PERMISSION_TEACHER_SUBJECT_EDIT = 'TEACHER_SUBJECT_EDIT';
const PERMISSION_TEACHER_SUBJECT_VIEW = 'TEACHER_SUBJECT_VIEW';
const PERMISSION_TEACHER_TIMETABLE_VIEW = 'TEACHER_TIMETABLE_VIEW';
const PERMISSION_TEACHER_VIEW = 'TEACHER_VIEW';
const PERMISSION_TRIGGER_VIEW = 'TRIGGER_VIEW';
const PERMISSION_USER_ADD = 'USER_ADD';
const PERMISSION_USER_CHANGE_PASSWORD = 'USER_CHANGE_PASSWORD';
const PERMISSION_USER_EDIT = 'USER_EDIT';
const PERMISSION_USER_MANAGE_ROLE = 'USER_MANAGE_ROLE';
const PERMISSION_USER_REMOVE = 'USER_REMOVE';
const PERMISSION_USER_RESET_PASSWORD = 'USER_RESET_PASSWORD';
const PERMISSION_USER_ROLE_ADD = 'USER_ROLE_ADD';
const PERMISSION_USER_ROLE_DELETE = 'USER_ROLE_DELETE';
const PERMISSION_USER_ROLE_EDIT = 'USER_ROLE_EDIT';
const PERMISSION_USER_ROLE_VIEW = 'USER_ROLE_VIEW';
const PERMISSION_USER_VIEW = 'USER_VIEW';
const PERMISSION_VIEW_LEGGER_LEVEL_0 = 'VIEW_LEGGER_LEVEL_0';
const PERMISSION_VIEW_LEGGER_LEVEL_1 = 'VIEW_LEGGER_LEVEL_1';
const PERMISSION_VIEW_LEGGER_LEVEL_2 = 'VIEW_LEGGER_LEVEL_2';
const PERMISSION_VIEW_LEGGER_LEVEL_3 = 'VIEW_LEGGER_LEVEL_3';
const PERMISSION_VIEW_LEGGER_LEVEL_4 = 'VIEW_LEGGER_LEVEL_4';
const PERMISSION_VIEW_LEGGER_TOGGLE_RANK_BY = 'VIEW_LEGGER_TOGGLE_RANK_BY';
const PERMISSION_YEAR_LEVEL_ADD = 'YEAR_LEVEL_ADD';
const PERMISSION_YEAR_LEVEL_EDIT = 'YEAR_LEVEL_EDIT';
const PERMISSION_YEAR_LEVEL_MAPPING_ADD = 'YEAR_LEVEL_MAPPING_ADD';
const PERMISSION_YEAR_LEVEL_MAPPING_EDIT = 'YEAR_LEVEL_MAPPING_EDIT';
const PERMISSION_YEAR_LEVEL_MAPPING_REMOVE = 'YEAR_LEVEL_MAPPING_REMOVE';
const PERMISSION_YEAR_LEVEL_MAPPING_VIEW = 'YEAR_LEVEL_MAPPING_VIEW';
const PERMISSION_YEAR_LEVEL_REMOVE = 'YEAR_LEVEL_REMOVE';
const PERMISSION_YEAR_LEVEL_VIEW = 'YEAR_LEVEL_VIEW';
const PERMISSION_YEAR_PATHWAY_ACADEMIC_ENABLED = 'YEAR_PATHWAY_ACADEMIC_ENABLED';
const PERMISSION_QUIZ_LMS_TEACHER = 'QUIZ_LMS_TEACHER';
const PERMISSION_WAITING_LIST_VIEW = 'ADMISSION_WAITING_LIST_VIEW';
const PERMISSION_WAITING_LIST_EDIT = 'ADMISSION_WAITING_LIST_EDIT';
const PERMISSION_WAITING_LIST_ADD = 'ADMISSION_WAITING_LIST_ADD';
const PERMISSION_WAITING_LIST_DELETE = 'ADMISSION_WAITING_LIST_DELETE';
const PERMISSION_WAITING_LIST_DELETE_TYPO = 'ADMISSION WAITING LIST_DELETE';
const PERMISSION_WAITING_LIST_EXPORT_EXCEL = 'ADMISSION_WAITING_LIST_EXPORT_EXCEL';
const PERMISSION_WAITING_LIST_UPLOAD = 'ADMISSION_WAITING_LIST_UPLOAD';
const PERMISSION_ADMISSION_DISCOUNT_MASTER_VIEW = 'ADMISSION_DISCOUNT_MASTER_VIEW';
const PERMISSION_ADMISSION_DISCOUNT_MASTER_ADD = 'ADMISSION_DISCOUNT_MASTER_ADD';
const PERMISSION_ADMISSION_DISCOUNT_MASTER_EDIT = 'ADMISSION_DISCOUNT_MASTER_EDIT';
const PERMISSION_ADMISSION_DISCOUNT_MASTER_DELETE = 'ADMISSION_DISCOUNT_MASTER_DELETE';
const PERMISSION_ADMISSION_DISCOUNT_MAPPING_VIEW = 'ADMISSION_DISCOUNT_MAPPING_VIEW';
const PERMISSION_ADMISSION_DISCOUNT_MAPPING_ADD = 'ADMISSION_DISCOUNT_MAPPING_ADD';
const PERMISSION_ADMISSION_DISCOUNT_MAPPING_EDIT = 'ADMISSION_DISCOUNT_MAPPING_EDIT';
const PERMISSION_ADMISSION_DISCOUNT_MAPPING_DELETE = 'ADMISSION_DISCOUNT_MAPPING_DELETE';
const PERMISSION_ADMISSION_DISCOUNT_APPROVAL_VIEW = 'ADMISSION_DISCOUNT_APPROVAL_VIEW';
const PERMISSION_ADMISSION_DISCOUNT_APPROVAL_APPROVE = 'ADMISSION_DISCOUNT_APPROVAL_APPROVE';
const PERMISSION_ADMISSION_FINAL_PAYMENT_STATUS_SYNC = 'ADMISSION_FINAL_PAYMENT_STATUS_SYNC';


/***/ }),

/***/ 61871:
/*!*************************************!*\
  !*** ./src/app/@core/data/roles.ts ***!
  \*************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ROLE": function() { return /* binding */ ROLE; }
/* harmony export */ });
const ROLE = {
    superadmin: 'SUPERADMIN',
    admin: 'ADMINUNIT',
    //
    head_master: 'KEPALASEKOLAH',
    //
    homeroom_teacher: 'WALIKELAS',
    teacher_subject: 'GURUMAPEL',
    staff: 'STAFF',
    //
    parent: 'ORANGTUA',
    student: 'STUDENT',
    candidate: 'CANDIDATE',
    // lain lain tambahin sendiri
};


/***/ }),

/***/ 5813:
/*!*******************************************!*\
  !*** ./src/app/@core/dummy/dummy-data.ts ***!
  \*******************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DUMMY_LIST_COUNT": function() { return /* binding */ DUMMY_LIST_COUNT; },
/* harmony export */   "DUMMY_ACADEMIC_YEARS": function() { return /* binding */ DUMMY_ACADEMIC_YEARS; },
/* harmony export */   "DUMMY_SCHOOL_LOCATIONS": function() { return /* binding */ DUMMY_SCHOOL_LOCATIONS; },
/* harmony export */   "DUMMY_BATCH_STEPS": function() { return /* binding */ DUMMY_BATCH_STEPS; },
/* harmony export */   "DUMMY_BANKS": function() { return /* binding */ DUMMY_BANKS; },
/* harmony export */   "DUMMY_BANK_ACCOUNTS_DEFAULT": function() { return /* binding */ DUMMY_BANK_ACCOUNTS_DEFAULT; },
/* harmony export */   "DUMMY_BANK_ACCOUNTS": function() { return /* binding */ DUMMY_BANK_ACCOUNTS; },
/* harmony export */   "getDummyBankAccountStore": function() { return /* binding */ getDummyBankAccountStore; },
/* harmony export */   "inquireDummyBankAccount": function() { return /* binding */ inquireDummyBankAccount; },
/* harmony export */   "listDummyBankAccounts": function() { return /* binding */ listDummyBankAccounts; },
/* harmony export */   "upsertDummyBankAccount": function() { return /* binding */ upsertDummyBankAccount; },
/* harmony export */   "deleteDummyBankAccount": function() { return /* binding */ deleteDummyBankAccount; },
/* harmony export */   "getDummyBankAccount": function() { return /* binding */ getDummyBankAccount; },
/* harmony export */   "getBankLogoPath": function() { return /* binding */ getBankLogoPath; },
/* harmony export */   "listBankAccountsForSchool": function() { return /* binding */ listBankAccountsForSchool; },
/* harmony export */   "DUMMY_REGISTRATION_STEPS": function() { return /* binding */ DUMMY_REGISTRATION_STEPS; },
/* harmony export */   "DUMMY_BATCHES_DEFAULT": function() { return /* binding */ DUMMY_BATCHES_DEFAULT; },
/* harmony export */   "DUMMY_BATCHES": function() { return /* binding */ DUMMY_BATCHES; },
/* harmony export */   "getDummyBatchStore": function() { return /* binding */ getDummyBatchStore; },
/* harmony export */   "getDummyBatch": function() { return /* binding */ getDummyBatch; },
/* harmony export */   "upsertDummyBatch": function() { return /* binding */ upsertDummyBatch; },
/* harmony export */   "deleteDummyBatch": function() { return /* binding */ deleteDummyBatch; },
/* harmony export */   "saveDummyBatchFormDraft": function() { return /* binding */ saveDummyBatchFormDraft; },
/* harmony export */   "loadDummyBatchFormDraft": function() { return /* binding */ loadDummyBatchFormDraft; },
/* harmony export */   "clearDummyBatchFormDraft": function() { return /* binding */ clearDummyBatchFormDraft; },
/* harmony export */   "buildDummyCandidates": function() { return /* binding */ buildDummyCandidates; },
/* harmony export */   "DUMMY_CANDIDATES": function() { return /* binding */ DUMMY_CANDIDATES; },
/* harmony export */   "buildDummyCandidateDetail": function() { return /* binding */ buildDummyCandidateDetail; },
/* harmony export */   "buildDummyCandidateProfilePdf": function() { return /* binding */ buildDummyCandidateProfilePdf; },
/* harmony export */   "buildDummyCandidateSiblings": function() { return /* binding */ buildDummyCandidateSiblings; },
/* harmony export */   "DUMMY_AGREEMENTS": function() { return /* binding */ DUMMY_AGREEMENTS; },
/* harmony export */   "DUMMY_AGREEMENT_SIGNATURES": function() { return /* binding */ DUMMY_AGREEMENT_SIGNATURES; },
/* harmony export */   "DUMMY_CRITERIA": function() { return /* binding */ DUMMY_CRITERIA; },
/* harmony export */   "DUMMY_SCHEDULES": function() { return /* binding */ DUMMY_SCHEDULES; },
/* harmony export */   "DUMMY_TEST_ATTENDANCES": function() { return /* binding */ DUMMY_TEST_ATTENDANCES; },
/* harmony export */   "DUMMY_SCORE_LIST_RESPONSE": function() { return /* binding */ DUMMY_SCORE_LIST_RESPONSE; },
/* harmony export */   "DUMMY_SCORES": function() { return /* binding */ DUMMY_SCORES; },
/* harmony export */   "DUMMY_FEE_RELATIONS": function() { return /* binding */ DUMMY_FEE_RELATIONS; },
/* harmony export */   "DUMMY_PAYMENT_REPORTS": function() { return /* binding */ DUMMY_PAYMENT_REPORTS; },
/* harmony export */   "DUMMY_CUSTOM_FORMS": function() { return /* binding */ DUMMY_CUSTOM_FORMS; },
/* harmony export */   "DUMMY_DISCOUNTS": function() { return /* binding */ DUMMY_DISCOUNTS; },
/* harmony export */   "DUMMY_RE_REGISTER": function() { return /* binding */ DUMMY_RE_REGISTER; },
/* harmony export */   "DUMMY_RELIGIONS": function() { return /* binding */ DUMMY_RELIGIONS; },
/* harmony export */   "DUMMY_NATIONALITIES": function() { return /* binding */ DUMMY_NATIONALITIES; },
/* harmony export */   "DUMMY_COUNTRIES": function() { return /* binding */ DUMMY_COUNTRIES; },
/* harmony export */   "DUMMY_PROVINCES": function() { return /* binding */ DUMMY_PROVINCES; },
/* harmony export */   "DUMMY_YEAR_LEVELS_DEFAULT": function() { return /* binding */ DUMMY_YEAR_LEVELS_DEFAULT; },
/* harmony export */   "DUMMY_YEAR_LEVELS": function() { return /* binding */ DUMMY_YEAR_LEVELS; },
/* harmony export */   "getDummyYearLevelStore": function() { return /* binding */ getDummyYearLevelStore; },
/* harmony export */   "resetDummyYearLevels": function() { return /* binding */ resetDummyYearLevels; },
/* harmony export */   "listDummyYearLevels": function() { return /* binding */ listDummyYearLevels; },
/* harmony export */   "upsertDummyYearLevel": function() { return /* binding */ upsertDummyYearLevel; },
/* harmony export */   "addDummyYearLevel": function() { return /* binding */ addDummyYearLevel; },
/* harmony export */   "removeDummyYearLevel": function() { return /* binding */ removeDummyYearLevel; },
/* harmony export */   "DUMMY_MENU": function() { return /* binding */ DUMMY_MENU; },
/* harmony export */   "DUMMY_TENANT_PRODUCTS": function() { return /* binding */ DUMMY_TENANT_PRODUCTS; },
/* harmony export */   "DUMMY_REPORT_CHART": function() { return /* binding */ DUMMY_REPORT_CHART; },
/* harmony export */   "pagedMeta": function() { return /* binding */ pagedMeta; },
/* harmony export */   "pagedSlice": function() { return /* binding */ pagedSlice; },
/* harmony export */   "buildDummyPaymentDetailV2": function() { return /* binding */ buildDummyPaymentDetailV2; },
/* harmony export */   "ok": function() { return /* binding */ ok; },
/* harmony export */   "okTenant": function() { return /* binding */ okTenant; },
/* harmony export */   "clearAllDummyLocalStorage": function() { return /* binding */ clearAllDummyLocalStorage; }
/* harmony export */ });
/** Local-only fixture data for dummy login sessions. */
const TENANT = '00000000-0000-0000-0000-000000000001';
/** Rows for every paginated list — enough to exercise multi-page UI. */
const DUMMY_LIST_COUNT = 200;
/** Max visible string length for table columns. */
const COL_MAX = 20;
const LS_PREFIX = 'skr.dummy.';
function times(n, fn) {
    return Array.from({ length: n }, (_, i) => fn(i + 1));
}
/** Truncate display strings so table cells stay ≤ 20 chars. */
function clip(value, max = COL_MAX) {
    const s = value == null ? '' : String(value);
    return s.length <= max ? s : s.slice(0, max);
}
function readLs(key, fallback) {
    try {
        const raw = localStorage.getItem(LS_PREFIX + key);
        if (raw == null || raw === '') {
            return fallback;
        }
        return JSON.parse(raw);
    }
    catch (_a) {
        return fallback;
    }
}
function writeLs(key, value) {
    try {
        localStorage.setItem(LS_PREFIX + key, JSON.stringify(value));
    }
    catch (_a) {
        // ignore quota / private mode
    }
}
function removeLs(key) {
    try {
        localStorage.removeItem(LS_PREFIX + key);
    }
    catch (_a) {
        // ignore
    }
}
const DUMMY_ACADEMIC_YEARS = times(10, (i) => {
    const start = 2016 + i;
    return {
        academic_year_id: i,
        academic_year_val: `${start}/${start + 1}`,
        academic_year: `${start}/${start + 1}`,
        is_current: i === 10,
    };
});
/**
 * Sample building footprints (Kebon Jeruk / West Jakarta area) —
 * green “kotakan gedung” for dashboard OSM fit-to-object demo.
 * Rings are [lat, lng] closed polygons roughly matching rooftops.
 */
const DUMMY_SCHOOL_BUILDINGS = [
    {
        // SMP area near Jl. Kebon Jeruk Raya / Anggrek
        lat: -6.19135,
        lng: 106.76955,
        polygon: [
            [-6.19118, 106.76935],
            [-6.19118, 106.76978],
            [-6.19155, 106.76978],
            [-6.19155, 106.76935],
            [-6.19118, 106.76935],
        ],
    },
    {
        lat: -6.19085,
        lng: 106.77015,
        polygon: [
            [-6.19072, 106.76995],
            [-6.19072, 106.77038],
            [-6.19102, 106.77038],
            [-6.19102, 106.76995],
            [-6.19072, 106.76995],
        ],
    },
    {
        lat: -6.19195,
        lng: 106.7691,
        polygon: [
            [-6.19178, 106.7689],
            [-6.19178, 106.76935],
            [-6.19215, 106.76935],
            [-6.19215, 106.7689],
            [-6.19178, 106.7689],
        ],
    },
    {
        lat: -6.1904,
        lng: 106.7694,
        polygon: [
            [-6.19025, 106.7692],
            [-6.19025, 106.7696],
            [-6.19055, 106.7696],
            [-6.19055, 106.7692],
            [-6.19025, 106.7692],
        ],
    },
    {
        lat: -6.1924,
        lng: 106.7702,
        polygon: [
            [-6.19225, 106.77],
            [-6.19225, 106.77045],
            [-6.19258, 106.77045],
            [-6.19258, 106.77],
            [-6.19225, 106.77],
        ],
    },
    {
        lat: -6.1911,
        lng: 106.7686,
        polygon: [
            [-6.19095, 106.7684],
            [-6.19095, 106.76885],
            [-6.19128, 106.76885],
            [-6.19128, 106.7684],
            [-6.19095, 106.7684],
        ],
    },
    {
        lat: -6.1928,
        lng: 106.7695,
        polygon: [
            [-6.19265, 106.7693],
            [-6.19265, 106.76975],
            [-6.19298, 106.76975],
            [-6.19298, 106.7693],
            [-6.19265, 106.7693],
        ],
    },
    {
        lat: -6.1902,
        lng: 106.7705,
        polygon: [
            [-6.19005, 106.7703],
            [-6.19005, 106.77075],
            [-6.19038, 106.77075],
            [-6.19038, 106.7703],
            [-6.19005, 106.7703],
        ],
    },
    {
        lat: -6.1917,
        lng: 106.7706,
        polygon: [
            [-6.19155, 106.7704],
            [-6.19155, 106.77085],
            [-6.19188, 106.77085],
            [-6.19188, 106.7704],
            [-6.19155, 106.7704],
        ],
    },
    {
        lat: -6.1899,
        lng: 106.7689,
        polygon: [
            [-6.18975, 106.7687],
            [-6.18975, 106.76915],
            [-6.19008, 106.76915],
            [-6.19008, 106.7687],
            [-6.18975, 106.7687],
        ],
    },
];
/** Keep lookup/filter options small; list tables use modulo over these. */
const DUMMY_SCHOOL_LOCATIONS = times(10, (i) => {
    const building = DUMMY_SCHOOL_BUILDINGS[(i - 1) % DUMMY_SCHOOL_BUILDINGS.length];
    return {
        school_location_id: i,
        school_level_id: ((i - 1) % 3) + 1,
        school_name: clip(`School ${i}`),
        school_short_name: clip(`Camp ${i}-${['SD', 'SMP', 'SMA'][(i - 1) % 3]}`),
        school_level_name: ['SD', 'SMP', 'SMA'][(i - 1) % 3],
        school_location_name: clip(`Campus ${i}`),
        latitude: building.lat,
        longitude: building.lng,
        /** Building footprint ring [lat, lng][] for OSM polygon + fitBounds. */
        building_polygon: building.polygon,
    };
});
const DUMMY_BATCH_STEPS = [
    'Registration',
    'Registration Payment',
    'Test Schedule',
    'Test Result',
    'Store',
    'Final Payment',
];
const DUMMY_BANKS = [
    { bank_code: 'bca', bank_name: 'BCA' },
    { bank_code: 'mandiri', bank_name: 'Mandiri' },
    { bank_code: 'bni', bank_name: 'BNI' },
    { bank_code: 'bri', bank_name: 'BRI' },
    { bank_code: 'bsm', bank_name: 'BSI (Bank Syariah Indonesia)' },
    { bank_code: 'bca_syr', bank_name: 'BCA Syariah' },
    { bank_code: 'btn', bank_name: 'BTN' },
    { bank_code: 'cimb', bank_name: 'CIMB Niaga' },
    { bank_code: 'danamon', bank_name: 'Danamon' },
    { bank_code: 'permata', bank_name: 'Permata' },
    { bank_code: 'bii', bank_name: 'Maybank Indonesia' },
    { bank_code: 'panin', bank_name: 'Panin Bank' },
    { bank_code: 'uob', bank_name: 'TMRW / UOB' },
    { bank_code: 'ocbc', bank_name: 'OCBC NISP' },
    { bank_code: 'citibank', bank_name: 'Citibank' },
    { bank_code: 'muamalat', bank_name: 'Muamalat' },
    { bank_code: 'btpn', bank_name: 'BTPN / Jenius' },
    { bank_code: 'artos', bank_name: 'Bank Jago' },
    { bank_code: 'royal', bank_name: 'blu by BCA Digital' },
    { bank_code: 'nationalnobu', bank_name: 'Nobu Bank' },
    { bank_code: 'kesejahteraan_ekonomi', bank_name: 'Seabank' },
    { bank_code: 'hana', bank_name: 'LINE Bank / KEB Hana' },
    { bank_code: 'dbs', bank_name: 'DBS Indonesia' },
    { bank_code: 'mega', bank_name: 'Bank Mega' },
    { bank_code: 'mega_syr', bank_name: 'Bank Mega Syariah' },
    { bank_code: 'sinarmas', bank_name: 'Bank Sinarmas' },
    { bank_code: 'bjb', bank_name: 'BJB' },
    { bank_code: 'dki', bank_name: 'Bank DKI' },
    { bank_code: 'jawa_tengah', bank_name: 'Bank Jateng' },
    { bank_code: 'jawa_timur', bank_name: 'Bank Jatim' },
    { bank_code: 'bali', bank_name: 'BPD Bali' },
    { bank_code: 'commonwealth', bank_name: 'Commonwealth Bank' },
    { bank_code: 'aceh', bank_name: 'Bank Aceh Syariah' },
    { bank_code: 'ovo', bank_name: 'OVO' },
    { bank_code: 'dana', bank_name: 'DANA' },
    { bank_code: 'linkaja', bank_name: 'LinkAja' },
    { bank_code: 'gopay', bank_name: 'GoPay' },
    { bank_code: 'shopeepay', bank_name: 'ShopeePay' },
];
const BANK_ACCOUNTS_LS_KEY = 'bank_accounts';
let bankAccountSeq = 3;
let bankAccountStore = null;
const DUMMY_BANK_ACCOUNTS_DEFAULT = [
    {
        bank_account_id: 1,
        bank_code: 'bca',
        bank_name: 'BCA',
        account_number: '1234567890',
        account_holder_name: clip('Yayasan Sokrates'),
        scope_type: 'foundation',
        school_location_ids: [],
        school_location_names: [],
        is_active: true,
        notes: clip('Rekening yayasan'),
    },
    {
        bank_account_id: 2,
        bank_code: 'mandiri',
        bank_name: 'Mandiri',
        account_number: '9876543210',
        account_holder_name: clip('Campus 1 Admisi'),
        scope_type: 'schools',
        school_location_ids: [1, 2],
        school_location_names: [clip('Campus 1'), clip('Campus 2')],
        is_active: true,
        notes: clip('TF manual SD/SMP'),
    },
];
/** @deprecated use getDummyBankAccountStore() */
const DUMMY_BANK_ACCOUNTS = DUMMY_BANK_ACCOUNTS_DEFAULT;
function persistBankAccounts(rows) {
    bankAccountStore = rows;
    writeLs(BANK_ACCOUNTS_LS_KEY, rows);
}
function getDummyBankAccountStore() {
    if (!bankAccountStore) {
        const loaded = readLs(BANK_ACCOUNTS_LS_KEY, null);
        bankAccountStore =
            loaded && Array.isArray(loaded) && loaded.length
                ? loaded.map((row) => (Object.assign({}, row)))
                : DUMMY_BANK_ACCOUNTS_DEFAULT.map((row) => (Object.assign({}, row)));
        const maxId = bankAccountStore.reduce((max, row) => Math.max(max, +row.bank_account_id || 0), 0);
        bankAccountSeq = Math.max(maxId + 1, 3);
        if (!loaded || !loaded.length) {
            writeLs(BANK_ACCOUNTS_LS_KEY, bankAccountStore);
        }
    }
    return bankAccountStore;
}
/** Deterministic local inquiry for Bank Account drawer (dummy session). */
function inquireDummyBankAccount(bankCode, accountNumber) {
    const bank = DUMMY_BANKS.find((b) => b.bank_code === String(bankCode));
    const number = String(accountNumber || '').replace(/\D/g, '');
    if (!bank) {
        return { status: false, message: 'Bank tidak ditemukan' };
    }
    if (!number || number.length < 6) {
        return { status: false, message: 'Nomor rekening tidak valid' };
    }
    const known = {
        'bca:1234567890': 'Yayasan Sokrates',
        'mandiri:9876543210': 'Campus 1 Admisi',
    };
    const key = `${bank.bank_code}:${number}`;
    const holder = known[key] || `REK ${bank.bank_name.toUpperCase()} ${number.slice(-4)}`;
    return {
        status: true,
        data: {
            bank_code: bank.bank_code,
            bank_name: bank.bank_name,
            account_number: number,
            account_holder_name: holder,
        },
    };
}
function listDummyBankAccounts(search) {
    const rows = getDummyBankAccountStore();
    const q = (search || '').trim().toLowerCase();
    if (!q) {
        return [...rows];
    }
    return rows.filter((row) => {
        const hay = [
            row.bank_name,
            row.account_number,
            row.account_holder_name,
            row.scope_type,
            ...(row.school_location_names || []),
        ]
            .join(' ')
            .toLowerCase();
        return hay.includes(q);
    });
}
function upsertDummyBankAccount(payload) {
    const store = getDummyBankAccountStore();
    if (payload.bank_account_id) {
        const idx = store.findIndex((r) => r.bank_account_id === payload.bank_account_id);
        if (idx >= 0) {
            store[idx] = Object.assign(Object.assign(Object.assign({}, store[idx]), payload), { bank_account_id: payload.bank_account_id });
            persistBankAccounts([...store]);
            return store[idx];
        }
    }
    const row = {
        bank_account_id: bankAccountSeq++,
        bank_code: payload.bank_code || '',
        bank_name: payload.bank_name,
        account_number: payload.account_number,
        account_holder_name: payload.account_holder_name,
        scope_type: payload.scope_type,
        school_location_ids: payload.school_location_ids || [],
        school_location_names: payload.school_location_names || [],
        is_active: payload.is_active !== false,
        notes: payload.notes || '',
    };
    store.unshift(row);
    persistBankAccounts([...store]);
    return row;
}
function deleteDummyBankAccount(bankAccountId) {
    const store = getDummyBankAccountStore();
    const idx = store.findIndex((r) => r.bank_account_id === bankAccountId);
    if (idx < 0) {
        return false;
    }
    store.splice(idx, 1);
    persistBankAccounts([...store]);
    return true;
}
function getDummyBankAccount(bankAccountId) {
    return getDummyBankAccountStore().find((r) => r.bank_account_id === +bankAccountId) || null;
}
const BANK_LOGO_CODES = new Set(['bca', 'mandiri', 'bni', 'bri']);
/** Local brand mark path for bank preview cards. */
function getBankLogoPath(bankCode) {
    const code = String(bankCode || '')
        .trim()
        .toLowerCase();
    if (BANK_LOGO_CODES.has(code)) {
        return `assets/images/banks/${code}.svg`;
    }
    return 'assets/images/banks/default.svg';
}
/** Active bank accounts for a school (foundation + matching multi-school). */
function listBankAccountsForSchool(schoolLocationId) {
    const locationId = schoolLocationId != null ? +schoolLocationId : null;
    return getDummyBankAccountStore().filter((row) => {
        if (!row.is_active) {
            return false;
        }
        if (row.scope_type === 'foundation') {
            return true;
        }
        if (!locationId) {
            return true;
        }
        return (row.school_location_ids || []).includes(locationId);
    }).map((row) => (Object.assign(Object.assign({}, row), { label: `${row.bank_name} · ${row.account_number} · ${row.account_holder_name}` })));
}
const DUMMY_REGISTRATION_STEPS = DUMMY_BATCH_STEPS.map((step_name, index) => ({
    step_id: index + 1,
    step_name,
    step_order: index + 1,
    agreements: [],
}));
const DUMMY_BATCHES_DEFAULT = times(DUMMY_LIST_COUNT, (i) => {
    const school = DUMMY_SCHOOL_LOCATIONS[(i - 1) % DUMMY_SCHOOL_LOCATIONS.length];
    return {
        batch_id: i,
        tenant_uuid: TENANT,
        academic_year: '2025/2026',
        school_location_id: school.school_location_id,
        school_level_id: school.school_level_id,
        school_name: school.school_name,
        school_location_name: school.school_location_name,
        school_level_name: school.school_level_name,
        batch_name: clip(`Batch ${i}`),
        label: clip(`Batch ${i}`),
        participant_category: i % 2 === 0 ? 'External' : 'Internal',
        start_datetime: '2025-01-01T00:00:00.000Z',
        end_datetime: '2025-12-31T23:59:59.000Z',
        batch_full: false,
        candidate_registered: 5 + (i % 5),
        max_register: 100,
        candidate_accepted: 2 + (i % 3),
        max_accepted: 50,
        is_online: true,
        is_offline: false,
        registration_steps: DUMMY_REGISTRATION_STEPS.map((step) => (Object.assign({}, step))),
        registration_payment_amount: 500000,
        registration_payment_date: '2025-06-30T00:00:00.000Z',
        registration_payment_bank_account_id: 1,
        final_payment_bank_account_id: 1,
        notes: [],
    };
});
/** Runtime alias — prefer getDummyBatchStore() for mutable list. */
const DUMMY_BATCHES = DUMMY_BATCHES_DEFAULT;
const BATCHES_LS_KEY = 'batches';
const BATCH_DRAFT_LS_KEY = 'batch_form_draft';
let batchStore = null;
let batchSeq = DUMMY_LIST_COUNT + 1;
function getDummyBatchStore() {
    if (!batchStore) {
        const loaded = readLs(BATCHES_LS_KEY, null);
        batchStore =
            loaded && Array.isArray(loaded) && loaded.length
                ? loaded
                : DUMMY_BATCHES_DEFAULT.map((row) => (Object.assign(Object.assign({}, row), { registration_steps: (row.registration_steps || []).map((s) => (Object.assign({}, s))) })));
        const maxId = batchStore.reduce((max, row) => Math.max(max, +row.batch_id || 0), 0);
        batchSeq = Math.max(maxId + 1, DUMMY_LIST_COUNT + 1);
        if (!loaded || !loaded.length) {
            writeLs(BATCHES_LS_KEY, batchStore);
        }
    }
    return batchStore;
}
function persistBatches(rows) {
    batchStore = rows;
    writeLs(BATCHES_LS_KEY, rows);
}
function getDummyBatch(batchId) {
    return getDummyBatchStore().find((b) => +b.batch_id === +batchId) || null;
}
function upsertDummyBatch(payload) {
    const store = getDummyBatchStore();
    const id = (payload === null || payload === void 0 ? void 0 : payload.batch_id) ? +payload.batch_id : null;
    if (id) {
        const idx = store.findIndex((b) => +b.batch_id === id);
        if (idx >= 0) {
            store[idx] = Object.assign(Object.assign(Object.assign({}, store[idx]), payload), { batch_id: id });
            persistBatches([...store]);
            return store[idx];
        }
    }
    const row = Object.assign(Object.assign({}, payload), { batch_id: batchSeq++, tenant_uuid: (payload === null || payload === void 0 ? void 0 : payload.tenant_uuid) || TENANT, label: (payload === null || payload === void 0 ? void 0 : payload.label) || (payload === null || payload === void 0 ? void 0 : payload.batch_name) || `Batch ${batchSeq - 1}` });
    store.unshift(row);
    persistBatches([...store]);
    return row;
}
function deleteDummyBatch(batchId) {
    const store = getDummyBatchStore();
    const idx = store.findIndex((b) => +b.batch_id === +batchId);
    if (idx < 0) {
        return false;
    }
    store.splice(idx, 1);
    persistBatches([...store]);
    return true;
}
function saveDummyBatchFormDraft(draft) {
    writeLs(BATCH_DRAFT_LS_KEY, draft || null);
}
function loadDummyBatchFormDraft() {
    return readLs(BATCH_DRAFT_LS_KEY, null);
}
function clearDummyBatchFormDraft() {
    removeLs(BATCH_DRAFT_LS_KEY);
}
const STATUSES = [
    { current_status: 'registration', current_status_label: clip('Registration') },
    { current_status: 'registration_payment', current_status_label: clip('Reg Payment') },
    { current_status: 'test_schedule', current_status_label: clip('Test Schedule') },
    { current_status: 'test_result', current_status_label: clip('Test Result') },
    { current_status: 'store', current_status_label: clip('Store') },
    { current_status: 'final_payment', current_status_label: clip('Final Payment') },
    { current_status: 'completed', current_status_label: clip('Completed') },
];
/** Group every 3 candidates as siblings; first id in group is primary. */
function dummySiblingMeta(i) {
    const groupStart = Math.floor((i - 1) / 3) * 3 + 1;
    const groupIds = [groupStart, groupStart + 1, groupStart + 2].filter((id) => id <= DUMMY_LIST_COUNT);
    // Leave some solo candidates (groups starting at 4, 7, … every other trio)
    const hasSiblings = groupIds.length > 1 && Math.floor((i - 1) / 3) % 2 === 0;
    if (!hasSiblings) {
        return {
            has_siblings: false,
            is_first_sibling: true,
            first_sibling_id: null,
            first_sibling_name: null,
            sibling_names: [],
            siblings: [],
            siblings_of_label: null,
        };
    }
    const firstId = groupIds[0];
    const firstName = clip(`Kandidat ${firstId}`);
    const siblings = groupIds
        .filter((id) => id !== i)
        .map((id) => {
        const school = DUMMY_SCHOOL_LOCATIONS[(id - 1) % DUMMY_SCHOOL_LOCATIONS.length];
        return {
            candidate_id: id,
            candidate_name: clip(`Kandidat ${id}`),
            photo_url: null,
            year_level_name: clip(`Tingkat ${((id - 1) % 10) + 1}`),
            school_name: school.school_name,
            school_location_name: school.school_location_name,
            school_level_name: school.school_level_name,
            gender: id % 2 === 0 ? 'Female' : 'Male',
        };
    });
    const isFirst = i === firstId;
    return {
        has_siblings: true,
        is_first_sibling: isFirst,
        first_sibling_id: firstId,
        first_sibling_name: firstName,
        sibling_names: siblings.map((s) => s.candidate_name),
        siblings,
        siblings_of_label: isFirst ? null : firstName,
    };
}
function dummyTestMeta(statusKey, i) {
    const hasSchedule = !['registration', 'registration_payment'].includes(statusKey);
    if (!hasSchedule) {
        return {
            test_date: null,
            test_status: null,
            attendance_status: null,
            test_room: null,
            test_result: null,
            score: null,
        };
    }
    const hasResult = ['test_result', 'store', 'final_payment', 'completed'].includes(statusKey);
    const attendance = i % 3 === 0 ? 'absent' : 'present';
    const passed = i % 2 === 0;
    return {
        test_date: '2025-07-01T08:00:00.000Z',
        test_status: hasResult ? 'completed' : statusKey === 'test_schedule' ? 'scheduled' : 'waiting',
        attendance_status: statusKey === 'test_schedule' && i % 5 === 0 ? null : attendance,
        test_room: clip(`R. ${String.fromCharCode(65 + ((i - 1) % 5))}${(i % 3) + 1}`),
        test_result: hasResult ? (passed ? 'accepted' : 'rejected') : null,
        score: hasResult ? 60 + (i % 40) : null,
    };
}
function buildDummyCandidates(count = DUMMY_LIST_COUNT) {
    return times(count, (i) => {
        const status = STATUSES[(i - 1) % STATUSES.length];
        const batch = DUMMY_BATCHES[(i - 1) % DUMMY_BATCHES.length];
        const school = DUMMY_SCHOOL_LOCATIONS[(i - 1) % DUMMY_SCHOOL_LOCATIONS.length];
        const sibling = dummySiblingMeta(i);
        const test = dummyTestMeta(status.current_status, i);
        return {
            candidate_id: i,
            tenant_uuid: TENANT,
            batch_id: batch.batch_id,
            batch_name: batch.batch_name,
            candidate_name: clip(`Kandidat ${i}`),
            nisn: clip(`${1000000000 + i}`),
            form_number: clip(`FRM-${String(i).padStart(4, '0')}`),
            enroll_school_location_id: school.school_location_id,
            enroll_school_level_id: school.school_level_id,
            school_location_name: school.school_location_name,
            school_level_name: school.school_level_name,
            school_name: school.school_name,
            origin_school: clip(`Asal ${i}`),
            year_level_id: ((i - 1) % 10) + 1,
            year_level_name: clip(`Tingkat ${((i - 1) % 10) + 1}`),
            gender: i % 2 === 0 ? 'Female' : 'Male',
            date_of_birth: `2010-0${(i % 9) + 1}-15`,
            email: clip(`k${i}@dummy.local`),
            phone_number: clip(`0812345${String(i).padStart(4, '0')}`),
            username: clip(`cand${i}`),
            participant_category: batch.participant_category,
            current_status: status.current_status,
            current_status_label: status.current_status_label,
            next_status: null,
            next_status_label: null,
            created_at: '2025-06-01T08:00:00.000Z',
            is_re_register: false,
            staff_name: clip('Local Admin'),
            contact: clip(`0812345${String(i).padStart(4, '0')}`),
            waiting_list_assigned_by: clip('Local Admin'),
            batch_details_previous: batch.batch_name,
            batch_details_targets: clip(`Batch ${((i % 10) + 1)}`),
            has_siblings: sibling.has_siblings,
            is_first_sibling: sibling.is_first_sibling,
            first_sibling_id: sibling.first_sibling_id,
            first_sibling_name: sibling.first_sibling_name,
            sibling_names: sibling.sibling_names,
            siblings: sibling.siblings,
            siblings_of_label: sibling.siblings_of_label,
            test_date: test.test_date,
            test_status: test.test_status,
            attendance_status: test.attendance_status,
            test_room: test.test_room,
            test_result: test.test_result,
            score: test.score,
            // Payment payloads so list AKSI eye buttons render under dummy session
            allow_manual_payment: i % 3 === 0,
            final_payment_status: i % 2 === 0 ? 'paid' : 'unpaid',
            registration_payment: [
                {
                    payment_id: i,
                    payment_amount: 500000,
                    payment_status: 'waiting_for_verification',
                    payment_date: '2025-06-01T00:00:00.000Z',
                },
            ],
            payment: {
                payment_id: i,
                payment_amount: 500000,
                payment_status: 'confirmed',
            },
            waiting_for_verification_final_payments: i % 2 === 1
                ? [
                    {
                        payment_id: i,
                        payment_amount: 2500000,
                        payment_status: 'waiting_for_verification',
                        payment_date: '2025-08-01T00:00:00.000Z',
                    },
                ]
                : [],
            confirmed_final_payments: i % 2 === 0
                ? [
                    {
                        payment_id: i,
                        payment_amount: 2500000,
                        payment_status: 'confirmed',
                        payment_date: '2025-08-01T00:00:00.000Z',
                    },
                ]
                : [],
        };
    });
}
const DUMMY_CANDIDATES = buildDummyCandidates(DUMMY_LIST_COUNT);
/** Nested payload expected by information-v2 (candidateDetail / candidateMe). */
function buildDummyCandidateDetail(candidateId = 1) {
    const base = DUMMY_CANDIDATES.find((c) => c.candidate_id === candidateId) || DUMMY_CANDIDATES[0];
    const batch = DUMMY_BATCHES.find((b) => b.batch_id === base.batch_id) || DUMMY_BATCHES[0];
    return {
        candidate: Object.assign(Object.assign({}, base), { batch_academic_year: batch.academic_year, disable_edit_button: false, place_of_birth: clip('Jakarta'), address: clip(`Jl Dummy ${base.candidate_id}`), religion: clip('Islam'), nationality: clip('WNI'), blood_type: 'O', previous_school: base.origin_school }),
        status: {
            // Keep Profile tab enabled in local dummy (registration_unfilled disables it)
            current_status: 'completed',
            current_status_label: clip('Completed'),
            cancelled_notes: null,
        },
        steps: DUMMY_REGISTRATION_STEPS.map((step) => (Object.assign(Object.assign({}, step), { agreements: [], is_done: step.step_order === 1 }))),
        schedules: [],
        notes: [],
        parents: {
            father: {
                name: clip(`Ayah ${base.candidate_id}`),
                phone_number: '081111111111',
                email: clip(`ayah${base.candidate_id}@d.local`),
            },
            mother: {
                name: clip(`Ibu ${base.candidate_id}`),
                phone_number: '082222222222',
                email: clip(`ibu${base.candidate_id}@d.local`),
            },
        },
        siblings: [],
        achievements: [],
    };
}
function pdfEscape(value) {
    return String(value == null ? '' : value)
        .replace(/\\/g, '\\\\')
        .replace(/\(/g, '\\(')
        .replace(/\)/g, '\\)')
        .replace(/[^\x20-\x7E]/g, ' ');
}
function pdfPad(n) {
    const raw = String(n);
    return ('0000000000' + raw).slice(-10);
}
function pdfDocument(stream) {
    const objects = [
        '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
        '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
        '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] ' +
            '/Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
        '4 0 obj\n<< /Length ' + stream.length + ' >>\nstream\n' + stream + '\nendstream\nendobj\n',
        '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
        '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    ];
    let body = '%PDF-1.4\n';
    const offsets = [];
    objects.forEach((obj) => {
        offsets.push(body.length);
        body += obj;
    });
    const xrefStart = body.length;
    let xref = 'xref\n0 ' + (objects.length + 1) + '\n0000000000 65535 f \n';
    offsets.forEach((offset) => {
        xref += pdfPad(offset) + ' 00000 n \n';
    });
    body += xref;
    body += 'trailer\n<< /Size ' + (objects.length + 1) + ' /Root 1 0 R >>\n';
    body += 'startxref\n' + xrefStart + '\n%%EOF';
    return new Blob([body], { type: 'application/pdf' });
}
/** One-page profile PDF so the list action can download without the export service. */
function buildDummyCandidateProfilePdf(candidateId) {
    const detail = buildDummyCandidateDetail(candidateId);
    const c = detail.candidate;
    const father = detail.parents.father;
    const mother = detail.parents.mother;
    const siblingNames = c.sibling_names || [];
    const lines = [
        'Nama             : ' + (c.candidate_name || '-'),
        'No. Form         : ' + (c.form_number || '-'),
        'NISN             : ' + (c.nisn || '-'),
        'Jenis Kelamin    : ' + (c.gender || '-'),
        'Tanggal Lahir    : ' + (c.date_of_birth || '-'),
        'Tempat Lahir     : ' + (c.place_of_birth || '-'),
        'Agama            : ' + (c.religion || '-'),
        'Kewarganegaraan  : ' + (c.nationality || '-'),
        'Alamat           : ' + (c.address || '-'),
        'Asal Sekolah     : ' + (c.origin_school || '-'),
        'Tingkat          : ' + (c.year_level_name || '-'),
        'Lokasi Sekolah   : ' + (c.school_location_name || '-'),
        'Batch            : ' + (c.batch_name || '-'),
        'Tahun Ajaran     : ' + (c.batch_academic_year || '-'),
        'Status           : ' + (c.current_status_label || '-'),
        'Email            : ' + (c.email || '-'),
        'Telepon          : ' + (c.phone_number || c.contact || '-'),
        'Nama Ayah        : ' + (father.name || '-'),
        'Nama Ibu         : ' + (mother.name || '-'),
        'Saudara          : ' + (siblingNames.length ? siblingNames.join(', ') : '-'),
    ];
    const commands = [
        '0.145 0.267 0.561 rg',
        '0 790 595 52 re f',
        '1 1 1 rg',
        'BT',
        '/F2 18 Tf',
        '48 814 Td',
        '(' + pdfEscape('PROFIL KANDIDAT') + ') Tj',
        '/F1 10 Tf',
        '0 -16 Td',
        '(' + pdfEscape('Local Dummy School') + ') Tj',
        'ET',
        '0.067 0.094 0.153 rg',
        'BT',
        '/F1 11 Tf',
        '48 752 Td',
    ];
    lines.forEach((line, index) => {
        if (index > 0) {
            commands.push('0 -22 Td');
        }
        commands.push('(' + pdfEscape(line) + ') Tj');
    });
    commands.push('ET');
    return pdfDocument(commands.join('\n'));
}
function buildDummyCandidateSiblings(candidateId = 1) {
    // Return empty list so information-v2 uses elseBlock (no nested nb-tabset).
    // Nested Nebular tabsets collapse locally and render a blank body.
    return [];
}
const DUMMY_AGREEMENTS = times(DUMMY_LIST_COUNT, (i) => {
    const school = DUMMY_SCHOOL_LOCATIONS[(i - 1) % DUMMY_SCHOOL_LOCATIONS.length];
    const active = i % 2 === 0;
    return {
        agreement_id: i,
        agreement_master_id: i,
        agreement_name: clip(`Agreement ${i}`),
        agreement_title: clip(`Perjanjian ${i}`),
        agreement_content: `<p>Isi perjanjian dummy ${i}</p>`,
        status: active ? 'active' : 'draft',
        agreement_active_status: active ? 'ACTIVE' : 'INACTIVE',
        revision: i % 3,
        signature_count: i % 20,
        approved_count: i % 20,
        school_location_id: school.school_location_id,
        school_location_ids: [school.school_location_id],
        school_location_names: school.school_location_name,
        school_locations: [
            {
                school_location_id: school.school_location_id,
                school_location_name: school.school_location_name,
                school_short_name: school.school_short_name,
                school_name: school.school_name,
            },
        ],
        revision_histories: [],
        created_at: '2025-01-01T00:00:00.000Z',
        created_by: 1,
        created_by_name: clip('Local Admin'),
        updated_at: null,
        updated_by_name: null,
    };
});
const DUMMY_AGREEMENT_SIGNATURES = times(DUMMY_LIST_COUNT, (i) => ({
    signature_id: i,
    candidate_id: ((i - 1) % DUMMY_LIST_COUNT) + 1,
    candidate_name: clip(`Kandidat ${i}`),
    batch_name: clip(`Batch ${((i - 1) % 10) + 1}`),
    signed_by: clip('Parent'),
    signed_at: '2025-06-01T08:00:00.000Z',
}));
/** Criteria list expects grouped rows, not flat criteria items. */
const DUMMY_CRITERIA = times(DUMMY_LIST_COUNT, (i) => {
    const school = DUMMY_SCHOOL_LOCATIONS[(i - 1) % DUMMY_SCHOOL_LOCATIONS.length];
    return {
        academic_year: '2025/2026',
        school_level_id: school.school_level_id,
        school_location_id: school.school_location_id,
        school_location_name: school.school_location_name,
        total_assessment: 2,
        criterias: [
            {
                criteria_id: i * 2 - 1,
                criteria_name: clip(`Krit ${i}A`),
                minimum_score: 70,
                assessments: [{ assessment_name: clip('Tes Tertulis') }],
            },
            {
                criteria_id: i * 2,
                criteria_name: clip(`Krit ${i}B`),
                minimum_score: 65,
                assessments: [{ assessment_name: clip('Wawancara') }],
            },
        ],
    };
});
const DUMMY_SCHEDULES = times(DUMMY_LIST_COUNT, (i) => {
    const school = DUMMY_SCHOOL_LOCATIONS[(i - 1) % DUMMY_SCHOOL_LOCATIONS.length];
    const batch = DUMMY_BATCHES[(i - 1) % DUMMY_BATCHES.length];
    return {
        schedule_id: i,
        schedule_name: clip(`Jadwal ${i}`),
        school_name: school.school_name,
        school_location_id: school.school_location_id,
        school_location_name: school.school_location_name,
        batch_id: batch.batch_id,
        batch_name: batch.batch_name,
        test_batch: batch.batch_name,
        academic_year: '2025/2026',
        total_participant: 10 + (i % 40),
        announcement: '2025-07-15T09:00:00.000Z',
        start_datetime: '2025-07-01T08:00:00.000Z',
        end_datetime: '2025-07-01T12:00:00.000Z',
        criterias: [],
        participants: [],
        monitoring: false,
    };
});
const DUMMY_TEST_ATTENDANCES = times(DUMMY_LIST_COUNT, (i) => {
    const candidate = DUMMY_CANDIDATES[(i - 1) % DUMMY_CANDIDATES.length];
    return {
        attendance_id: i,
        candidate_id: candidate.candidate_id,
        candidate_name: candidate.candidate_name,
        form_number: candidate.form_number,
        gender: candidate.gender,
        date_of_birth: candidate.date_of_birth,
        schedule_id: ((i - 1) % 10) + 1,
        test_date: '2025-07-01T08:00:00.000Z',
        status: i % 2 === 0 ? 'present' : 'absent',
    };
});
/** Score list page expects object with chart series + lists, not a flat array. */
const DUMMY_SCORE_LIST_RESPONSE = {
    max_register_chart: [{ name: 'Max Register', data: times(10, (i) => 10 + i * 2) }],
    max_accepted_chart: [{ name: 'Max Accepted', data: times(10, (i) => 5 + i) }],
    lists: times(DUMMY_LIST_COUNT, (i) => {
        const school = DUMMY_SCHOOL_LOCATIONS[(i - 1) % DUMMY_SCHOOL_LOCATIONS.length];
        const candidate = DUMMY_CANDIDATES[(i - 1) % DUMMY_CANDIDATES.length];
        return {
            score_id: i,
            candidate_id: candidate.candidate_id,
            candidate_name: candidate.candidate_name,
            student_name: candidate.candidate_name,
            school_name: school.school_name,
            school_level_name: school.school_level_name,
            schedule_id: ((i - 1) % 10) + 1,
            score: 60 + (i % 40),
            test_result: i % 2 === 0 ? 'accepted' : 'rejected',
        };
    }),
};
/** Kept for detail/participant endpoints that still expect row-level scores. */
const DUMMY_SCORES = DUMMY_SCORE_LIST_RESPONSE.lists;
const DUMMY_FEE_RELATIONS = times(DUMMY_LIST_COUNT, (i) => {
    const candidate = DUMMY_CANDIDATES[(i - 1) % DUMMY_CANDIDATES.length];
    const batch = DUMMY_BATCHES[(i - 1) % DUMMY_BATCHES.length];
    const school = DUMMY_SCHOOL_LOCATIONS[(i - 1) % DUMMY_SCHOOL_LOCATIONS.length];
    const feeAmount = 1000000 * ((i % 10) + 1);
    return {
        fee_relation_id: i,
        school_fee_student_relation_id: i,
        candidate_id: candidate.candidate_id,
        candidate_name: candidate.candidate_name,
        student_name: candidate.candidate_name,
        batch_id: batch.batch_id,
        batch_name: batch.batch_name,
        school_location_name: school.school_location_name,
        school_level_name: school.school_level_name,
        fee_name: clip(`Biaya ${i}`),
        fee_amount: feeAmount,
        fee_amount_original: feeAmount,
        total_discount: 0,
        total_payment: Math.floor(feeAmount / 2),
        final_payment_amount: Math.floor(feeAmount / 2),
        current_status: i % 2 === 0 ? 'payment_final_waiting' : 'payment_final_confirmation_waiting',
        start_datetime: batch.start_datetime,
        end_datetime: batch.end_datetime,
        amount: feeAmount,
    };
});
const DUMMY_PAYMENT_REPORTS = times(DUMMY_LIST_COUNT, (i) => {
    const candidate = DUMMY_CANDIDATES[(i - 1) % DUMMY_CANDIDATES.length];
    const batch = DUMMY_BATCHES[(i - 1) % DUMMY_BATCHES.length];
    const school = DUMMY_SCHOOL_LOCATIONS[(i - 1) % DUMMY_SCHOOL_LOCATIONS.length];
    return {
        candidate_id: candidate.candidate_id,
        candidate_name: candidate.candidate_name,
        batch_name: batch.batch_name,
        school_location_name: school.school_location_name,
        school_level_name: school.school_level_name,
        fee_final: 5000000,
        total_final_payment: 2500000,
        outstanding_final: 2500000,
        final_payment_status: i % 2 === 0 ? 'paid' : 'unpaid',
        final_payment_date: '2025-08-01T00:00:00.000Z',
        fee_registration: 500000,
        registration_payment_amount: 500000,
        outstanding_registration: 0,
        registration_payment_status: 'paid',
        registration_payment_date: '2025-06-01T00:00:00.000Z',
    };
});
const DUMMY_CUSTOM_FORMS = times(DUMMY_LIST_COUNT, (i) => {
    const school = DUMMY_SCHOOL_LOCATIONS[(i - 1) % DUMMY_SCHOOL_LOCATIONS.length];
    const year = DUMMY_ACADEMIC_YEARS[(i - 1) % DUMMY_ACADEMIC_YEARS.length];
    return {
        custom_registration_form_id: i,
        custom_registration_form_name: clip(`Form Reg ${i}`),
        academic_year: year.academic_year_val,
        school_locations: [
            {
                school_location_id: school.school_location_id,
                school_location_name: school.school_location_name,
            },
        ],
        created_at: '2025-01-01T00:00:00.000Z',
        created_by: 1,
        created_by_name: clip('Local Admin'),
    };
});
const DUMMY_DISCOUNTS = times(DUMMY_LIST_COUNT, (i) => {
    const school = DUMMY_SCHOOL_LOCATIONS[(i - 1) % DUMMY_SCHOOL_LOCATIONS.length];
    return {
        discount_id: i,
        discount_name: clip(`Diskon ${i}`),
        discount_type: i % 2 === 0 ? 'percentage' : 'nominal',
        discount_value: i % 2 === 0 ? 10 : 500000,
        school_location_id: school.school_location_id,
        school_location_name: school.school_location_name,
    };
});
const DUMMY_RE_REGISTER = times(DUMMY_LIST_COUNT, (i) => {
    const batch = DUMMY_BATCHES[(i - 1) % DUMMY_BATCHES.length];
    const school = DUMMY_SCHOOL_LOCATIONS[(i - 1) % DUMMY_SCHOOL_LOCATIONS.length];
    return {
        re_register_id: i,
        batch_step_target: clip('Registration'),
        total: (i % 20) + 2,
        batch_target: {
            batch_id: batch.batch_id,
            batch_name: batch.batch_name,
            school_location_name: school.school_location_name,
        },
    };
});
const DUMMY_RELIGIONS = [
    { religion_id: 1, religion_name: 'Islam' },
    { religion_id: 2, religion_name: 'Kristen' },
    { religion_id: 3, religion_name: 'Katolik' },
    { religion_id: 4, religion_name: 'Hindu' },
    { religion_id: 5, religion_name: 'Buddha' },
    { religion_id: 6, religion_name: 'Konghucu' },
    { religion_id: 7, religion_name: 'Lainnya' },
    { religion_id: 8, religion_name: clip('Agama 8') },
    { religion_id: 9, religion_name: clip('Agama 9') },
    { religion_id: 10, religion_name: clip('Agama 10') },
];
const DUMMY_NATIONALITIES = times(10, (i) => ({
    nationality_id: i,
    nationality_name: i === 1 ? 'Indonesia' : clip(`Kewarganegaraan ${i}`),
}));
const DUMMY_COUNTRIES = times(10, (i) => ({
    country_id: i,
    country_name: i === 1 ? 'Indonesia' : clip(`Negara ${i}`),
}));
const DUMMY_PROVINCES = times(10, (i) => ({
    province_id: i,
    province_name: clip(`Provinsi ${i}`),
    country_id: 1,
}));
const YEAR_LEVELS_LS_KEY = 'year_levels';
/** Seed defaults for batch quota table (`description` is what the UI displays). */
const DUMMY_YEAR_LEVELS_DEFAULT = [
    ...['Kelas 1', 'Kelas 2', 'Kelas 3', 'Kelas 4', 'Kelas 5', 'Kelas 6'].map((name, idx) => ({
        year_level_id: idx + 1,
        year_level_name: name,
        description: name,
        label: name,
        school_level_id: 1,
        school_location_id: 1,
        order_number: idx + 1,
    })),
    ...['Kelas 7', 'Kelas 8', 'Kelas 9'].map((name, idx) => ({
        year_level_id: idx + 7,
        year_level_name: name,
        description: name,
        label: name,
        school_level_id: 2,
        school_location_id: 2,
        order_number: idx + 1,
    })),
    ...['Kelas 10', 'Kelas 11', 'Kelas 12'].map((name, idx) => ({
        year_level_id: idx + 10,
        year_level_name: name,
        description: name,
        label: name,
        school_level_id: 3,
        school_location_id: 3,
        order_number: idx + 1,
    })),
];
/** @deprecated use getDummyYearLevelStore() — kept for callers that still import the const name */
const DUMMY_YEAR_LEVELS = DUMMY_YEAR_LEVELS_DEFAULT;
let yearLevelStore = null;
let yearLevelSeq = 13;
function cloneYearLevels(rows) {
    return rows.map((row) => (Object.assign({}, row)));
}
function persistYearLevels(rows) {
    yearLevelStore = rows;
    writeLs(YEAR_LEVELS_LS_KEY, rows);
}
function loadYearLevelsFromStorage() {
    const loaded = readLs(YEAR_LEVELS_LS_KEY, null);
    if (loaded && Array.isArray(loaded) && loaded.length) {
        return cloneYearLevels(loaded);
    }
    const seeded = cloneYearLevels(DUMMY_YEAR_LEVELS_DEFAULT);
    writeLs(YEAR_LEVELS_LS_KEY, seeded);
    return seeded;
}
function getDummyYearLevelStore() {
    if (!yearLevelStore) {
        yearLevelStore = loadYearLevelsFromStorage();
        const maxId = yearLevelStore.reduce((max, row) => Math.max(max, +row.year_level_id || 0), 0);
        yearLevelSeq = maxId + 1;
    }
    return yearLevelStore;
}
function resetDummyYearLevels() {
    persistYearLevels(cloneYearLevels(DUMMY_YEAR_LEVELS_DEFAULT));
    yearLevelSeq = 13;
    return getDummyYearLevelStore();
}
/** Filter dummy year levels by school level / location from API request body. */
function listDummyYearLevels(filter) {
    const schoolLevelId = (filter === null || filter === void 0 ? void 0 : filter.school_level_id) ? +filter.school_level_id : null;
    const schoolLocationId = (filter === null || filter === void 0 ? void 0 : filter.school_location_id) ? +filter.school_location_id : null;
    let rows = [...getDummyYearLevelStore()];
    if (schoolLevelId) {
        rows = rows.filter((row) => +row.school_level_id === schoolLevelId);
    }
    if (!rows.length && schoolLocationId) {
        const location = DUMMY_SCHOOL_LOCATIONS.find((s) => +s.school_location_id === schoolLocationId);
        if (location) {
            rows = getDummyYearLevelStore().filter((row) => +row.school_level_id === +location.school_level_id);
        }
    }
    return rows.length ? rows : [...getDummyYearLevelStore()];
}
function upsertDummyYearLevel(payload) {
    const store = getDummyYearLevelStore();
    const idx = store.findIndex((row) => +row.year_level_id === +payload.year_level_id);
    if (idx < 0) {
        return null;
    }
    const name = String(payload.year_level_name || payload.description || store[idx].year_level_name).trim();
    store[idx] = Object.assign(Object.assign(Object.assign({}, store[idx]), payload), { year_level_id: +payload.year_level_id, year_level_name: name, description: name, label: name });
    persistYearLevels([...store]);
    return store[idx];
}
function addDummyYearLevel(payload) {
    const store = getDummyYearLevelStore();
    const name = String(payload.year_level_name || `Kelas ${yearLevelSeq}`).trim();
    const row = {
        year_level_id: yearLevelSeq++,
        year_level_name: name,
        description: name,
        label: name,
        school_level_id: +(payload.school_level_id || 1),
        school_location_id: +(payload.school_location_id || 1),
        order_number: store.filter((r) => +r.school_level_id === +(payload.school_level_id || 1)).length + 1,
    };
    store.push(row);
    persistYearLevels([...store]);
    return row;
}
function removeDummyYearLevel(yearLevelId) {
    const store = getDummyYearLevelStore();
    const idx = store.findIndex((row) => +row.year_level_id === +yearLevelId);
    if (idx < 0) {
        return false;
    }
    store.splice(idx, 1);
    persistYearLevels([...store]);
    return true;
}
const DUMMY_MENU = {
    ADMISSION_REPORT_VIEW: { status: 'new', link_old: null },
    ADMISSION_AGREEMENT_VIEW: { status: 'new', link_old: null },
    ADMISSION_CUSTOM_REGISTRATION_FORM_VIEW: { status: 'new', link_old: null },
    ADMISSION_PARENT_REGISTRATION: { status: 'new', link_old: null },
    ADMISSION_BATCH_VIEW: { status: 'new', link_old: null },
    ADMISSION_TEST_CRITERIA_VIEW: { status: 'new', link_old: null },
    ADMISSION_TEST_SCHEDULE_PERIOD_VIEW: { status: 'new', link_old: null },
    ADMISSION_TEST_ATTENDANCE_VIEW: { status: 'new', link_old: null },
    ADMISSION_CANDIDATE_VIEW: { status: 'new', link_old: null },
    ADMISSION_BANK_ACCOUNT_VIEW: { status: 'new', link_old: null },
};
const DUMMY_TENANT_PRODUCTS = [
    { code: 'lms_admission', name: 'LMS Admission', enabled: true, product_id: 4 },
];
/** Shape expected by dashboard reportChart() */
const DUMMY_REPORT_CHART = {
    categories: [
        { participant_category: 'Internal', total: 40 },
        { participant_category: 'External', total: 60 },
    ],
    genders: [
        { gender: 'Male', total: 50 },
        { gender: 'Female', total: 50 },
    ],
    origin_schools: times(10, (i) => ({
        origin_school: clip(`Asal ${i}`),
        total: 5 + i,
    })),
    year_levels: times(10, (i) => ({
        year_level_name: clip(`Tingkat ${i}`),
        total: Math.max(1, 15 - i),
    })),
    final_payments: { paid: 30, unpaid: 70, total: 100, total_payments: 450000000 },
    registration_payments: { paid: 60, unpaid: 40, total: 100, total_payments: 150000000 },
};
function pagedMeta(total = DUMMY_LIST_COUNT, size = 50, offset = 0) {
    const safeSize = size || 50;
    return {
        page: {
            offset,
            size: safeSize,
            page_number: Math.floor(offset / safeSize) || 0,
            total_elements: total,
            total_pages: Math.ceil(total / safeSize) || 1,
        },
    };
}
/** Slice a list using request offset/size (query params or JSON body). */
function pagedSlice(items, offset = 0, size = 50) {
    const safeOffset = Math.max(0, Number(offset) || 0);
    const safeSize = Math.max(1, Number(size) || 50);
    return {
        data: items.slice(safeOffset, safeOffset + safeSize),
        meta: pagedMeta(items.length, safeSize, safeOffset),
    };
}
/** Payload for payment-detail-v2 modal (`/v1/candidates/:id/payments-v2`). */
function buildDummyPaymentDetailV2(candidateId = 1) {
    const id = Number(candidateId) || 1;
    const paid = id % 2 === 0;
    const feeAmount = 15000000;
    const paidAmount = paid ? feeAmount : 5000000;
    const remaining = Math.max(0, feeAmount - paidAmount);
    return {
        registration_payment: [
            {
                registration_payment_id: id,
                registration_payment_method: 'Bank Transfer',
                registration_payment_holder_name: clip(`Ortu ${id}`),
                registration_payment_account_number: `123456789${id}`,
                registration_payment_amount: 500000,
                registration_payment_date: '2025-06-01T00:00:00.000Z',
                registration_payment_notes: clip('Biaya daftar'),
                registration_payment_confirmation: true,
                registration_payment_slip_pathfile: '',
                is_payment_gateway: false,
            },
        ],
        final_payments: [
            {
                final_payment_id: id,
                final_payment_method: 'Bank Transfer',
                final_holder_deposito_name: clip(`Ortu ${id}`),
                final_bank_account_number: `987654321${id}`,
                final_payment_amount: paidAmount,
                final_payment_date: '2025-08-15T00:00:00.000Z',
                final_payment_notes: clip('Cicilan 1'),
                final_payment_slip: null,
                final_payment_slip_pathfile: '',
                is_payment_gateway: false,
                confirmed: paid ? true : null,
                rejected: null,
                fee_names: clip('Uang Pangkal'),
                final_payment_items: [
                    {
                        fee_name: clip('Uang Pangkal'),
                        amount: paidAmount,
                    },
                ],
            },
            ...(paid
                ? []
                : [
                    {
                        final_payment_id: id + 1000,
                        final_payment_method: 'Cash',
                        final_holder_deposito_name: clip(`Ortu ${id}`),
                        final_bank_account_number: null,
                        final_payment_amount: 2500000,
                        final_payment_date: '2025-09-01T00:00:00.000Z',
                        final_payment_notes: clip('Menunggu verifikasi'),
                        final_payment_slip: null,
                        final_payment_slip_pathfile: '',
                        is_payment_gateway: false,
                        confirmed: null,
                        rejected: null,
                        fee_names: clip('SPP'),
                        final_payment_items: [
                            {
                                fee_name: clip('SPP'),
                                amount: 2500000,
                            },
                        ],
                    },
                ]),
        ],
        fees: [
            {
                fee_name: clip('Uang Pangkal'),
                va_number: `8808${String(id).padStart(6, '0')}`,
                bank_code: 'BCA',
                total_amount: feeAmount,
                fee_amount: feeAmount,
                before_discount: feeAmount,
                total_discount: 0,
                total_payment: paidAmount,
                remaining,
                due_date: '2025-12-31T00:00:00.000Z',
                is_confirmed: paid,
                discounts: [],
            },
            {
                fee_name: clip('SPP Tahun 1'),
                va_number: `8809${String(id).padStart(6, '0')}`,
                bank_code: 'BCA',
                total_amount: 6000000,
                fee_amount: 6000000,
                before_discount: 6000000,
                total_discount: 500000,
                total_payment: paid ? 5500000 : 0,
                remaining: paid ? 0 : 5500000,
                due_date: '2026-01-15T00:00:00.000Z',
                is_confirmed: paid,
                discounts: [
                    {
                        discount_name: clip('Early Bird'),
                        discount_type: false,
                        discount_value: 500000,
                    },
                ],
            },
        ],
        total_final_payment: paidAmount,
        total_remaining: remaining + (paid ? 0 : 5500000),
    };
}
function ok(data, meta) {
    return { status: true, data, meta: meta || undefined, message: 'OK (dummy)' };
}
/** Tenant service envelope: consumers read `res.result.data`. */
function okTenant(data) {
    return { status: true, result: { data }, message: 'OK (dummy)' };
}
/** Clear every skr.dummy.* key and in-memory stores. */
function clearAllDummyLocalStorage() {
    try {
        const keys = [];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith(LS_PREFIX)) {
                keys.push(key);
            }
        }
        keys.forEach((key) => localStorage.removeItem(key));
    }
    catch (_a) {
        // ignore
    }
    bankAccountStore = null;
    yearLevelStore = null;
    batchStore = null;
}


/***/ }),

/***/ 92048:
/*!*************************************************************!*\
  !*** ./src/app/@core/interceptors/dummy-api.interceptor.ts ***!
  \*************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DummyApiInterceptor": function() { return /* binding */ DummyApiInterceptor; }
/* harmony export */ });
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common/http */ 31887);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 267);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../environments/environment */ 24766);
/* harmony import */ var _dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../dummy/dummy-data */ 5813);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 42741);





/**
 * Short-circuits admission API calls during local dummy login.
 * IMPORTANT: do NOT inject AuthService/HttpClient-based services here
 * (circular DI with HTTP_INTERCEPTORS). Token is mirrored to browser localStorage
 * via ConfigService.setConfig('auth.token', ...) in AuthService.setToken().
 */
class DummyApiInterceptor {
    intercept(request, next) {
        if (!this.isDummySession()) {
            return next.handle(request);
        }
        const body = this.mockBody(request);
        if (body === null) {
            return next.handle(request);
        }
        // Blob/excel downloads: return an empty spreadsheet-ish blob so saveAs doesn't crash
        if (request.responseType === 'blob') {
            const blob = body instanceof Blob
                ? body
                : new Blob([JSON.stringify(body)], {
                    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                });
            return (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.of)(new _angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpResponse({
                status: 200,
                body: blob,
            }));
        }
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.of)(new _angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpResponse({
            status: 200,
            body,
        }));
    }
    isDummySession() {
        if (!_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.local || !_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.dummyAuth) {
            return false;
        }
        try {
            return localStorage.getItem('auth.token') === _environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.dummyAuth.token;
        }
        catch (_a) {
            return false;
        }
    }
    idFrom(url, pattern, fallback = 1) {
        return Number((url.match(pattern) || [])[1] || fallback);
    }
    /** Read offset/size from query string, URL, or JSON body (list APIs use either). */
    pageArgs(request) {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        let urlOffset = null;
        let urlSize = null;
        try {
            const parsed = new URL(request.url, 'http://localhost');
            urlOffset = parsed.searchParams.get('offset');
            urlSize = parsed.searchParams.get('size');
        }
        catch (_j) {
            // ignore malformed absolute URLs
        }
        const qOffset = (_b = (_a = request.params) === null || _a === void 0 ? void 0 : _a.get) === null || _b === void 0 ? void 0 : _b.call(_a, 'offset');
        const qSize = (_d = (_c = request.params) === null || _c === void 0 ? void 0 : _c.get) === null || _d === void 0 ? void 0 : _d.call(_c, 'size');
        const body = request.body || {};
        const offset = Number((_f = (_e = qOffset !== null && qOffset !== void 0 ? qOffset : urlOffset) !== null && _e !== void 0 ? _e : body.offset) !== null && _f !== void 0 ? _f : 0) || 0;
        const size = Number((_h = (_g = qSize !== null && qSize !== void 0 ? qSize : urlSize) !== null && _g !== void 0 ? _g : body.size) !== null && _h !== void 0 ? _h : 15) || 15;
        return { offset, size };
    }
    okPaged(items, request) {
        const { offset, size } = this.pageArgs(request);
        const sliced = (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.pagedSlice)(items, offset, size);
        return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)(sliced.data, sliced.meta);
    }
    mockBody(request) {
        var _a, _b, _c, _d;
        const url = request.url.toLowerCase();
        const method = request.method.toUpperCase();
        // Real captcha / login still go through (dummy login short-circuits earlier in AuthService)
        if (url.includes('/captcha') || url.includes('/login-admission')) {
            return null;
        }
        // Tenant-http uses { result: { data } } envelope
        if (url.includes('tenant-http') || url.includes('sokrates-tenant-products') || url.includes('tenant-products')) {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.okTenant)(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_TENANT_PRODUCTS);
        }
        // Notification / onesignal / websocket — never hang
        if (url.includes('notification') || url.includes('onesignal') || url.includes('websocket')) {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)([]);
        }
        const isLocalBackend = url.includes('admission-http') ||
            url.includes('finance-http') ||
            url.includes('auth-http') ||
            url.includes('attendance-http') ||
            url.includes('academic-http') ||
            url.includes('/admission/') ||
            url.includes('/authless/') ||
            url.includes('localhost:3000');
        if (!isLocalBackend) {
            return null;
        }
        // ---- Specific routes (must run before broad collection matchers) ----
        // Bank master + local dummy inquiry
        if (method === 'GET' && url.includes('/v1/banks') && !url.includes('account-inquiry')) {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_BANKS);
        }
        if (method === 'POST' && url.includes('/v1/banks/account-inquiry')) {
            const result = (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.inquireDummyBankAccount)((_a = request.body) === null || _a === void 0 ? void 0 : _a.bank_code, (_b = request.body) === null || _b === void 0 ? void 0 : _b.account_number);
            if (!result.status) {
                return { status: false, message: result.message || 'Inquiry gagal', data: null };
            }
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)(result.data);
        }
        // Academic year
        if (url.includes('/v1/academic/select-academic-year-current-based') || url.includes('/v1/academic/select-academic-year')) {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_ACADEMIC_YEARS);
        }
        // School location / level / year level
        if (url.includes('/v1/academic/select-school-location-list')) {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_SCHOOL_LOCATIONS);
        }
        if (url.includes('/v1/academic/school-levels')) {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)([1, 2, 3].map((id) => ({
                school_level_id: id,
                school_level_name: ['SD', 'SMP', 'SMA'][id - 1],
            })));
        }
        if (url.includes('/v1/academic/year-levels/filtered') || url.includes('/v1/academic/year-levels')) {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)((0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.listDummyYearLevels)({
                school_level_id: (_c = request.body) === null || _c === void 0 ? void 0 : _c.school_level_id,
                school_location_id: (_d = request.body) === null || _d === void 0 ? void 0 : _d.school_location_id,
            }));
        }
        // General lists (path is religion-list / nationality-list in service)
        if (url.includes('/v1/general/religion')) {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_RELIGIONS);
        }
        if (url.includes('/v1/general/nationality')) {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_NATIONALITIES);
        }
        if (url.includes('/v1/general/country')) {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_COUNTRIES);
        }
        if (url.includes('/v1/general/province')) {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_PROVINCES);
        }
        // Dashboard reports
        if (url.includes('/v1/reports/candidate')) {
            return this.okPaged(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_CANDIDATES, request);
        }
        if (url.includes('/v1/reports/payment')) {
            return this.okPaged(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_PAYMENT_REPORTS, request);
        }
        if (url.includes('/v1/reports')) {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_REPORT_CHART);
        }
        if (url.includes('/v1/excel/sheet/reports') || url.includes('/export/')) {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_CANDIDATES);
        }
        if (url.includes('/v1/candidate-reports')) {
            return this.okPaged(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_CANDIDATES, request);
        }
        // Batches — detail / step / check-participant before list
        if (url.includes('/v1/batches/step')) {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_BATCH_STEPS);
        }
        if (url.includes('/v1/batches/copy-sources')) {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)((0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.getDummyBatchStore)());
        }
        if (url.includes('/check-participant')) {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)([]);
        }
        if (url.includes('/v1/batches/filtered') || url.includes('/v1/batches/internal')) {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)((0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.getDummyBatchStore)());
        }
        if (method === 'GET' && /\/v1\/batches\/\d+/.test(url)) {
            const id = this.idFrom(url, /\/v1\/batches\/(\d+)/);
            const store = (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.getDummyBatchStore)();
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)((0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.getDummyBatch)(id) || store[0] || null);
        }
        if (method === 'PUT' && /\/v1\/batches\/\d+/.test(url)) {
            const id = this.idFrom(url, /\/v1\/batches\/(\d+)/);
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)((0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.upsertDummyBatch)(Object.assign(Object.assign({}, (request.body || {})), { batch_id: id })));
        }
        if (method === 'DELETE' && /\/v1\/batches\/\d+/.test(url)) {
            const id = this.idFrom(url, /\/v1\/batches\/(\d+)/);
            (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.deleteDummyBatch)(id);
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)(true);
        }
        if (method === 'POST' && url.includes('/v1/batches') && !url.includes('filtered') && !url.includes('internal')) {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)((0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.upsertDummyBatch)(request.body || {}));
        }
        if (url.includes('/v1/batches') && method === 'GET') {
            return this.okPaged((0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.getDummyBatchStore)(), request);
        }
        if (url.includes('/v1/batches') && method === 'POST') {
            return this.okPaged((0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.getDummyBatchStore)(), request);
        }
        // Agreements — master_detail / signatures / delete before list
        if (url.includes('/master_detail/signatures')) {
            return this.okPaged(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_AGREEMENT_SIGNATURES, request);
        }
        if (url.includes('/master_detail')) {
            const id = this.idFrom(url, /\/v1\/agreements\/(\d+)/);
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_AGREEMENTS.find((a) => a.agreement_master_id === id) || _dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_AGREEMENTS[0]);
        }
        if (url.includes('/v1/agreements/') && url.includes('/delete')) {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)(true);
        }
        if (url.includes('/v1/agreements')) {
            return this.okPaged(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_AGREEMENTS, request);
        }
        // Candidates — sub-resources before list/detail
        if (url.includes('/v1/candidates/') && url.includes('/check-siblings')) {
            const id = this.idFrom(url, /\/v1\/candidates\/(\d+)/);
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)((0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.buildDummyCandidateSiblings)(id || 1));
        }
        if (url.includes('/v1/candidates/') && url.includes('/payments-v2')) {
            const id = this.idFrom(url, /\/v1\/candidates\/(\d+)/);
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)((0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.buildDummyPaymentDetailV2)(id || 1));
        }
        if (url.includes('/v1/candidates/') && url.includes('/payments')) {
            const id = this.idFrom(url, /\/v1\/candidates\/(\d+)/);
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)((0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.buildDummyPaymentDetailV2)(id || 1));
        }
        if (url.includes('/v1/candidates/') && url.includes('/pdf')) {
            const id = this.idFrom(url, /\/v1\/candidates\/(\d+)/);
            if (request.responseType === 'blob') {
                return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.buildDummyCandidateProfilePdf)(id || 1);
            }
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)({ title: 'candidate-profile.pdf' });
        }
        if (url.includes('/v1/candidates/') && url.includes('/files')) {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)([], (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.pagedMeta)(0));
        }
        if (url.includes('/v1/candidates/') && url.includes('/schedules')) {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_SCHEDULES.slice(0, 3), (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.pagedMeta)(3));
        }
        if (url.includes('/v1/candidates/') && url.includes('/results')) {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_SCORES.slice(0, 3), (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.pagedMeta)(3));
        }
        if (url.includes('/v1/candidates/') && url.includes('/discounts')) {
            return this.okPaged(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_DISCOUNTS, request);
        }
        if (url.includes('/v1/candidates/') && url.includes('/allow-manual-payment')) {
            const id = this.idFrom(url, /\/v1\/candidates\/(\d+)/);
            const checked = !!(request.body && request.body.allow_manual_payment);
            const candidate = _dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_CANDIDATES.find((c) => Number(c.candidate_id) === id);
            if (candidate) {
                candidate.allow_manual_payment = checked;
            }
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)([{ candidate_id: id, allow_manual_payment: checked }]);
        }
        if (url.includes('/v1/candidates/me') || url.includes('/v1/candidates/parent/me')) {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)((0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.buildDummyCandidateDetail)(1));
        }
        if (url.includes('/v1/candidates-v2') ||
            url.includes('/v1/candidates?') ||
            /\/v1\/candidates\/?(\?|$)/.test(url)) {
            return this.okPaged(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_CANDIDATES, request);
        }
        if (method === 'GET' && /\/v1\/candidates\/\d+(\/|$|\?)/.test(url)) {
            const id = this.idFrom(url, /\/v1\/candidates\/(\d+)/);
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)((0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.buildDummyCandidateDetail)(id || 1));
        }
        // Scores — object wrapper for list; participants / detail separately
        if (url.includes('/v1/scores/participants')) {
            return this.okPaged(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_SCORES, request);
        }
        if (url.includes('/v1/scores/') && /\/v1\/scores\/\d+\/\d+/.test(url)) {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_SCORES[0]);
        }
        if (url.includes('/v1/scores')) {
            // Score list UI expects { lists, charts } + paged meta over lists
            const { offset, size } = this.pageArgs(request);
            const sliced = (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.pagedSlice)(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_SCORE_LIST_RESPONSE.lists, offset, size);
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)(Object.assign(Object.assign({}, _dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_SCORE_LIST_RESPONSE), { lists: sliced.data }), sliced.meta);
        }
        // Schedules — detail before list
        if (method === 'GET' && /\/v1\/schedules\/\d+/.test(url)) {
            const id = this.idFrom(url, /\/v1\/schedules\/(\d+)/);
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_SCHEDULES.find((s) => s.schedule_id === id) || _dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_SCHEDULES[0]);
        }
        if (url.includes('/v1/schedules')) {
            return this.okPaged(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_SCHEDULES, request);
        }
        // Criteria / attendance
        if (url.includes('/v1/criterias')) {
            return this.okPaged(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_CRITERIA, request);
        }
        if (url.includes('/v1/test-attendances')) {
            return this.okPaged(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_TEST_ATTENDANCES, request);
        }
        // Fee relations
        if (url.includes('/v1/fee-relations/by-batch')) {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_FEE_RELATIONS);
        }
        if (url.includes('/v1/fee-relations')) {
            return this.okPaged(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_FEE_RELATIONS, request);
        }
        // Custom registration form
        if (method === 'GET' && /\/v1\/custom-form\/\d+/.test(url)) {
            const id = this.idFrom(url, /\/v1\/custom-form\/(\d+)/);
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_CUSTOM_FORMS.find((f) => f.custom_registration_form_id === id) || _dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_CUSTOM_FORMS[0]);
        }
        if (url.includes('/v1/custom-form')) {
            return this.okPaged(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_CUSTOM_FORMS, request);
        }
        // Waiting list / re-register
        if (url.includes('/v1/waiting-list')) {
            return this.okPaged(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_CANDIDATES, request);
        }
        if (url.includes('/v1/re-register')) {
            return this.okPaged(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_RE_REGISTER, request);
        }
        // Finance discount (master-discount / discounts)
        if (url.includes('master-discount') || url.includes('/admissions/discounts')) {
            if (method === 'GET' && /master-discount\/\d+/.test(url)) {
                const id = this.idFrom(url, /master-discount\/(\d+)/);
                return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_DISCOUNTS.find((d) => d.discount_id === id) || _dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_DISCOUNTS[0]);
            }
            return this.okPaged(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_DISCOUNTS, request);
        }
        // Menu
        if (url.includes('/v1/admin/menu')) {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)(_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.DUMMY_MENU);
        }
        // Mutations — acknowledge without hitting dead backends
        if (method === 'DELETE') {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)(true);
        }
        if (method === 'POST' || method === 'PUT' || method === 'PATCH') {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)(true);
        }
        // Safe default for remaining local backend GET traffic
        if (method === 'GET') {
            return (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.ok)([], (0,_dummy_dummy_data__WEBPACK_IMPORTED_MODULE_1__.pagedMeta)(0));
        }
        return null;
    }
}
DummyApiInterceptor.ɵfac = function DummyApiInterceptor_Factory(t) { return new (t || DummyApiInterceptor)(); };
DummyApiInterceptor.ɵprov = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineInjectable"]({ token: DummyApiInterceptor, factory: DummyApiInterceptor.ɵfac });


/***/ }),

/***/ 78821:
/*!******************************************************************!*\
  !*** ./src/app/@core/interceptors/sequential-api.interceptor.ts ***!
  \******************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SequentialApiInterceptor": function() { return /* binding */ SequentialApiInterceptor; }
/* harmony export */ });
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/common/http */ 31887);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 6006);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ 49688);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs */ 7535);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! rxjs */ 23974);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs/operators */ 23748);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs/operators */ 84816);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs/operators */ 16513);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! rxjs/operators */ 14089);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! rxjs/operators */ 72072);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! rxjs/operators */ 27813);
/* harmony import */ var _utils_config_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/config.service */ 95698);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _utils_local_storage_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/local-storage.service */ 74216);






/**
 * Sequential API Interceptor
 *
 * Ensures ALL HTTP requests are executed sequentially (one at a time).
 * This prevents race conditions and intermittent issues caused by concurrent API calls.
 *
 * How it works:
 * 1. All HTTP requests are queued in a single queue
 * 2. Requests are processed one by one using RxJS concatMap
 * 3. Next request only starts after previous one completes (success or error)
 * 4. Validates bearer token availability before allowing authenticated requests
 *
 * Token Validation Feature:
 * - Checks if bearer token is available in localStorage on initialization
 * - Blocks API requests that require authentication if token is not available
 * - Displays console.warn for blocked requests with detailed information
 * - Allows public endpoints (login, register, captcha, etc.) without token
 * - Prevents unauthorized API calls when website is first opened
 *
 * Performance Impact:
 * - Requests will take longer overall since they run sequentially
 * - But ensures data consistency and prevents race conditions
 *
 * @author Sokrates Team
 * @date 2025-01-08
 * @updated 2026-01-13 - Added bearer token validation
 * @updated 2026-01-19 - Fixed queue blocking issue: errors no longer stop subsequent requests
 */
class SequentialApiInterceptor {
    constructor(localStorageService) {
        this.localStorageService = localStorageService;
        // Single queue for ALL HTTP requests
        this.requestQueue$ = new rxjs__WEBPACK_IMPORTED_MODULE_2__.Subject();
        // Statistics for monitoring
        this.stats = {
            totalRequests: 0,
            completedRequests: 0,
            failedRequests: 0,
            queuedRequests: 0,
            retriedRequests: 0,
        };
        // Retry configuration
        this.MAX_RETRIES = 2;
        this.RETRY_DELAY_MS = 1000; // 1 second delay between retries
        // Token validation configuration
        this.TOKEN_VERIFICATION_DELAY_MS = 500; // Delay for token verification after login
        this.TOKEN_RETRY_DELAY_MS = 500; // Delay before retrying token check
        // Duplicate request detection configuration
        this.ENABLE_DUPLICATE_DETECTION = false; // Set to false to disable duplicate detection (TEMPORARILY DISABLED)
        this.DUPLICATE_TIME_WINDOW_MS = 1000; // Time window to check for duplicates (1 second)
        this.MAX_DUPLICATE_THRESHOLD = 2; // Max same requests allowed in time window
        // Logging configuration
        this.ENABLE_REQUEST_LOGGING = true; // Set to false to disable request logs
        this.ENABLE_STATS_LOGGING = false; // Set to true to enable stats logging
        this.ENABLE_DEBUG_LOGGING = false; // Set to true to enable debug logs
        // Token validation state
        this.isTokenAvailable = false;
        this.tokenCheckInProgress = false;
        // Duplicate request tracking
        this.requestHistory = new Map();
        // Public endpoints that don't require authentication
        this.PUBLIC_ENDPOINTS = [
            '/authless/',
            '/captcha',
            '/validate-captcha',
            '/register/',
            '/check-email',
            '/email/send-verification',
            '/email/resend-verification',
            '/login-admission/customer/auth/login-direct',
            '/login-admission/login/token',
            '/login/token',
            '/login-by-token',
            '/assets/',
            '/i18n/',
            '/tenant-http',
        ];
        // Login endpoints to monitor for auto token update
        this.LOGIN_ENDPOINTS = [
            '/login-admission/customer/auth/login-direct',
            '/login-admission/login/token',
            '/login/token',
            '/login',
            '/authless/verify-mfa',
        ];
        // Endpoints that require token despite containing /login
        this.TOKEN_REQUIRED_LOGIN_ENDPOINTS = [];
        // Check token availability on initialization
        this.checkTokenAvailability();
        // Setup queue processor - processes requests sequentially
        this.requestQueue$
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.concatMap)((queuedReq) => {
            this.stats.queuedRequests--;
            const currentRetry = queuedReq.retryCount || 0;
            // Log request start (for debugging)
            this.logRequest('START', queuedReq.request, undefined, undefined, currentRetry);
            // Execute the actual HTTP request with retry logic
            return queuedReq.handler.handle(queuedReq.request).pipe(
            // Retry logic: retry up to MAX_RETRIES times with delay
            (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.retryWhen)((errors) => errors.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.mergeMap)((error, index) => {
                const retryAttempt = index + 1;
                // Check if we should retry
                if (retryAttempt <= this.MAX_RETRIES && this.shouldRetry(error)) {
                    this.stats.retriedRequests++;
                    this.logRequest('RETRY', queuedReq.request, error.status, error.message, retryAttempt);
                    // Wait before retrying
                    return (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.timer)(this.RETRY_DELAY_MS);
                }
                // Max retries reached or error is not retryable, throw error
                return (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.throwError)(() => error);
            }))), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_8__.tap)({
                next: (event) => {
                    // Forward response to the original observer
                    queuedReq.subject.next(event);
                    // Log successful response
                    if (event instanceof _angular_common_http__WEBPACK_IMPORTED_MODULE_9__.HttpResponse) {
                        this.stats.completedRequests++;
                        this.logRequest('SUCCESS', queuedReq.request, event.status, undefined, currentRetry);
                        // Auto-update token status after successful login
                        this.checkLoginResponse(queuedReq.request, event);
                    }
                },
                error: (error) => {
                    // Log final error (after all retries)
                    this.stats.failedRequests++;
                    this.logRequest('ERROR', queuedReq.request, error.status, error.message, currentRetry);
                    // Forward error to the original observer
                    queuedReq.subject.error(error);
                },
                complete: () => {
                    // Complete the original observer
                    queuedReq.subject.complete();
                },
            }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_10__.catchError)((error) => {
                // Ensure error is forwarded to the original observer
                queuedReq.subject.error(error);
                // Return EMPTY instead of throwError to allow queue to continue processing
                // This ensures that even if one request fails, subsequent requests can still be processed
                return rxjs__WEBPACK_IMPORTED_MODULE_11__.EMPTY;
            }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_12__.finalize)(() => {
                // Log queue statistics
                this.logStats();
            }));
        }))
            .subscribe();
    }
    intercept(request, next) {
        // Only intercept API calls, not assets or other resources
        if (!this.shouldIntercept(request)) {
            // Let non-API requests pass through without queueing
            return next.handle(request);
        }
        // Check for duplicate requests (TEMPORARILY DISABLED)
        // if (this.ENABLE_DUPLICATE_DETECTION && this.isDuplicateRequest(request)) {
        //   this.logDuplicateRequest(request);
        //   // Return throwError instead of EMPTY to properly handle the cancellation
        //   return throwError(() => new Error('Duplicate request cancelled'));
        // }
        // Check if request requires bearer token
        if (this.requiresBearerToken(request)) {
            // Check if token is available in real-time (synchronous check)
            const tokenAvailable = this.checkTokenAvailabilitySync();
            if (!tokenAvailable) {
                this.logBlockedRequest(request, 'Bearer token not available');
                // Return throwError instead of EMPTY to properly handle the cancellation
                return (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.throwError)(() => new Error('Request blocked: Bearer token not available'));
            }
        }
        // Track this request for duplicate detection (TEMPORARILY DISABLED)
        // if (this.ENABLE_DUPLICATE_DETECTION) {
        //   this.trackRequest(request);
        // }
        // Increment statistics
        this.stats.totalRequests++;
        this.stats.queuedRequests++;
        // Create a subject to return to the caller
        const subject = new rxjs__WEBPACK_IMPORTED_MODULE_2__.Subject();
        // Add request to queue
        this.requestQueue$.next({
            request,
            handler: next,
            subject,
        });
        // Return observable that will emit when request is processed
        return subject.asObservable();
    }
    /**
     * Check if response is from login endpoint and update token status
     * This auto-detects successful login and refreshes token availability
     */
    checkLoginResponse(request, response) {
        if (!this.isLoginEndpoint(request.url) || response.status !== 200) {
            return;
        }
        const tokenValue = this.extractTokenFromResponse(response.body);
        if (tokenValue) {
            const endpoint = this.getShortUrl(request.url);
            this.debugLog('Login response detected:', response);
            this.debugLog('Has token in response:', tokenValue);
            this.debugLog('Endpoint:', endpoint);
            // IMMEDIATELY set token as available (optimistic update)
            this.isTokenAvailable = true;
            console.log(`%c[API Queue] Auto-Update (Immediate)`, 'color: #4CAF50; font-weight: bold', `\n  ✓ Login/Auth detected: ${endpoint}`, '\n  Token status updated IMMEDIATELY', '\n  Token is now available for authenticated requests');
            // Verify token is actually saved (async confirmation)
            this.verifyTokenAfterLogin();
        }
    }
    /**
     * Check if URL is a login endpoint
     */
    isLoginEndpoint(url) {
        const lowerUrl = url.toLowerCase();
        return this.LOGIN_ENDPOINTS.some((pattern) => lowerUrl.includes(pattern));
    }
    /**
     * Extract token from response body (supports multiple formats)
     */
    extractTokenFromResponse(body) {
        var _a, _b, _c, _d, _e;
        if (!body)
            return null;
        return (body.token ||
            ((_a = body.data) === null || _a === void 0 ? void 0 : _a.token) ||
            ((_b = body.data) === null || _b === void 0 ? void 0 : _b.token_next) ||
            ((_d = (_c = body.result) === null || _c === void 0 ? void 0 : _c.data) === null || _d === void 0 ? void 0 : _d.token_next) ||
            body.access_token ||
            ((_e = body.data) === null || _e === void 0 ? void 0 : _e.access_token) ||
            null);
    }
    /**
     * Verify token is saved to localStorage after login
     */
    verifyTokenAfterLogin() {
        setTimeout(() => {
            this.debugLog('Verifying token availability...');
            this.localStorageService.getItem(_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService.localStorage.token).subscribe((token) => {
                this.debugLog('Token from LocalStorageService (verification):', token);
                if (!this.isTokenValid(token)) {
                    console.warn('[API Queue] Token verification failed, will retry...');
                    setTimeout(() => this.checkTokenAvailability(), this.TOKEN_RETRY_DELAY_MS);
                }
                else {
                    this.debugLog('✓ Token verified successfully');
                }
            }, (error) => {
                console.error('[API Queue] Error verifying token after login:', error);
            });
        }, this.TOKEN_VERIFICATION_DELAY_MS);
    }
    /**
     * Validate if token value is valid
     */
    isTokenValid(token) {
        return !!token && token !== '' && token !== 'null' && token !== 'undefined';
    }
    /**
     * Debug log (only logs if debug logging is enabled)
     */
    debugLog(...args) {
        if (this.ENABLE_DEBUG_LOGGING) {
            console.log(...args);
        }
    }
    /**
     * Generate unique key for request (method + URL + body)
     */
    getRequestKey(request) {
        const method = request.method;
        const url = request.urlWithParams;
        const bodyKey = request.body ? JSON.stringify(request.body) : '';
        return `${method}:${url}:${bodyKey}`;
    }
    /**
     * Check if request is duplicate (same request in time window)
     */
    isDuplicateRequest(request) {
        const requestKey = this.getRequestKey(request);
        const now = Date.now();
        const timestamps = this.requestHistory.get(requestKey) || [];
        // Clean up old timestamps outside time window
        const recentTimestamps = timestamps.filter((timestamp) => now - timestamp < this.DUPLICATE_TIME_WINDOW_MS);
        // Check if we've exceeded the threshold
        return recentTimestamps.length >= this.MAX_DUPLICATE_THRESHOLD;
    }
    /**
     * Track request for duplicate detection
     */
    trackRequest(request) {
        const requestKey = this.getRequestKey(request);
        const now = Date.now();
        const timestamps = this.requestHistory.get(requestKey) || [];
        // Add current timestamp
        timestamps.push(now);
        // Clean up old timestamps
        const recentTimestamps = timestamps.filter((timestamp) => now - timestamp < this.DUPLICATE_TIME_WINDOW_MS);
        this.requestHistory.set(requestKey, recentTimestamps);
        // Periodically clean up the entire history map to prevent memory leaks
        this.cleanupRequestHistory();
    }
    /**
     * Clean up old entries from request history
     */
    cleanupRequestHistory() {
        const now = Date.now();
        // Only cleanup every 100 requests to avoid overhead
        if (this.stats.totalRequests % 100 === 0) {
            for (const [key, timestamps] of this.requestHistory.entries()) {
                const recentTimestamps = timestamps.filter((timestamp) => now - timestamp < this.DUPLICATE_TIME_WINDOW_MS);
                if (recentTimestamps.length === 0) {
                    this.requestHistory.delete(key);
                }
                else {
                    this.requestHistory.set(key, recentTimestamps);
                }
            }
        }
    }
    /**
     * Log duplicate request warning
     */
    logDuplicateRequest(request) {
        const timestamp = new Date().toISOString();
        const method = request.method;
        const url = this.getShortUrl(request.url);
        console.warn(`%c[API Queue] ${timestamp}`, 'color: #FF9800; font-weight: bold', `\n  ⚠ DUPLICATE: ${method} ${url}`, `\n  Reason: Same request detected ${this.MAX_DUPLICATE_THRESHOLD}+ times within ${this.DUPLICATE_TIME_WINDOW_MS}ms`, `\n  Action: Request has been cancelled to prevent redundant API calls`, `\n  Tip: Check your code for unnecessary duplicate requests or rapid button clicks`);
    }
    /**
     * Log blocked request warning
     */
    logBlockedRequest(request, reason) {
        const timestamp = new Date().toISOString();
        const method = request.method;
        const url = this.getShortUrl(request.url);
        console.warn(`%c[API Queue] ${timestamp}`, 'color: #FF5722; font-weight: bold', `\n  ⚠ BLOCKED: ${method} ${url}`, `\n  Reason: ${reason}`, `\n  Action: Request has been cancelled to prevent unauthorized API call`, `\n  Tip: Ensure user is logged in before making authenticated requests`);
    }
    /**
     * Check if bearer token is available in localStorage
     * Returns cached status for performance (updated by checkTokenAvailability)
     */
    checkTokenAvailabilitySync() {
        // Return cached status
        // This is updated by checkTokenAvailability() and checkLoginResponse()
        return this.isTokenAvailable;
    }
    /**
     * Check if bearer token is available in localStorage (Async - for initialization)
     */
    checkTokenAvailability() {
        if (this.tokenCheckInProgress) {
            return;
        }
        this.tokenCheckInProgress = true;
        this.localStorageService.getItem(_utils_config_service__WEBPACK_IMPORTED_MODULE_0__.ConfigService.localStorage.token).subscribe((token) => {
            this.isTokenAvailable = this.isTokenValid(token);
            this.tokenCheckInProgress = false;
            this.logTokenStatus();
        }, (error) => {
            this.isTokenAvailable = false;
            this.tokenCheckInProgress = false;
            console.error('[API Queue] Error checking token availability:', error);
        });
    }
    /**
     * Log token status
     */
    logTokenStatus() {
        if (this.isTokenAvailable) {
            console.log(`%c[API Queue] Token Status`, 'color: #4CAF50; font-weight: bold', '\n  ✓ Bearer token is available', '\n  Authenticated API requests are allowed');
        }
        else {
            console.log(`%c[API Queue] Token Status`, 'color: #FF9800; font-weight: bold', '\n  ⚠ Bearer token is NOT available', '\n  Only public API requests are allowed');
        }
    }
    /**
     * Determine if request requires bearer token
     * Returns true if the request needs authentication
     */
    requiresBearerToken(request) {
        const url = request.url.toLowerCase();
        // Check if URL matches any public endpoint
        const isPublicEndpoint = this.PUBLIC_ENDPOINTS.some((pattern) => url.includes(pattern));
        // Special case: endpoints that contain /login but still require token
        const requiresTokenDespiteLogin = this.TOKEN_REQUIRED_LOGIN_ENDPOINTS.some((pattern) => url.includes(pattern));
        // If it's a public endpoint and doesn't require token, return false
        if (isPublicEndpoint && !requiresTokenDespiteLogin) {
            return false;
        }
        // All other API calls require bearer token
        return true;
    }
    /**
     * Determine if request should be intercepted and queued
     * Only intercept actual API calls, not assets or other resources
     */
    shouldIntercept(request) {
        const url = request.url.toLowerCase();
        // List of API service endpoints to intercept
        // These match the services in @core/api folder
        const apiPatterns = [
            '/admission-http/',
            '/student-data-http/',
            '/student-http/',
            '/academic-http/',
            '/finance-http/',
            '/personnel-http/',
            '/asset-http/',
            '/attendance-http/',
            '/library-http/',
            '/extracurricular-http/',
            '/scoring-http/',
            '/report-card-http/',
            '/schedule-http/',
            '/store-http/',
            '/payment-gateway-http/',
            '/general-http/',
            '/admin-http/',
            '/survey-http/',
            '/setting-http/',
            '/information-http/',
            '/graduate-http/',
            '/tenant-http/',
            '/auth-http/',
            '/file-http/',
            '/notification-http/',
            '/message-http/',
            '/upload-http/',
            '/school-gallery-http/',
            '/payment-category-http/',
            '/store-new-http/', // StoreNewService
        ];
        // Check if URL contains any API pattern
        const isApiCall = apiPatterns.some((pattern) => url.includes(pattern));
        // Exclude these patterns (assets, config files, etc.)
        const excludePatterns = [
            '/assets/',
            '/i18n/',
            '.json',
            '.js',
            '.css',
            '.html',
            '.svg',
            '.png',
            '.jpg',
            '.jpeg',
            '.gif',
            '.woff',
            '.woff2',
            '.ttf',
            '.eot',
            'ngsw-worker',
            'manifest.json',
        ];
        // Check if URL should be excluded
        const shouldExclude = excludePatterns.some((pattern) => url.includes(pattern));
        // Intercept only if it's an API call and not in exclude list
        return isApiCall && !shouldExclude;
    }
    /**
     * Determine if error should be retried
     * Retry on network errors and 5xx server errors
     * Don't retry on 4xx client errors (bad request, unauthorized, etc.)
     */
    shouldRetry(error) {
        // Retry on network errors (status 0)
        if (error.status === 0) {
            return true;
        }
        // Retry on server errors (5xx)
        if (error.status >= 500 && error.status < 600) {
            return true;
        }
        // Don't retry on client errors (4xx)
        // 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, etc.
        return false;
    }
    /**
     * Log request details (for debugging)
     */
    logRequest(status, request, statusCode, errorMessage, retryCount) {
        if (!this.ENABLE_REQUEST_LOGGING)
            return;
        const timestamp = new Date().toISOString();
        const method = request.method;
        const url = this.getShortUrl(request.url);
        const retryInfo = retryCount ? ` (Retry ${retryCount}/${this.MAX_RETRIES})` : '';
        switch (status) {
            // case 'START':
            //   console.log(
            //     `%c[API Queue] ${timestamp}`,
            //     'color: #2196F3; font-weight: bold',
            //     `\n  ➤ ${method} ${url}${retryInfo}`,
            //     `\n  Queue: ${this.stats.queuedRequests} pending`,
            //   );
            //   break;
            // case 'SUCCESS':
            //   console.log(
            //     `%c[API Queue] ${timestamp}`,
            //     'color: #4CAF50; font-weight: bold',
            //     `\n  ✓ ${method} ${url}${retryInfo}`,
            //     `\n  Status: ${statusCode}`,
            //     `\n  Queue: ${this.stats.queuedRequests} pending`,
            //   );
            //   break;
            case 'RETRY':
                console.warn(`%c[API Queue] ${timestamp}`, 'color: #FF9800; font-weight: bold', `\n  ↻ ${method} ${url} - Retrying (${retryCount}/${this.MAX_RETRIES})`, `\n  Status: ${statusCode}`, `\n  Error: ${errorMessage}`, `\n  Waiting ${this.RETRY_DELAY_MS}ms before retry...`);
                break;
            case 'ERROR':
                console.error(`%c[API Queue] ${timestamp}`, 'color: #F44336; font-weight: bold', `\n  ✗ ${method} ${url}${retryInfo}`, `\n  Status: ${statusCode}`, `\n  Error: ${errorMessage}`, `\n  Queue: ${this.stats.queuedRequests} pending`, retryCount ? `\n  Failed after ${retryCount} retries` : '');
                break;
        }
    }
    /**
     * Log queue statistics
     */
    logStats() {
        if (!this.ENABLE_STATS_LOGGING)
            return;
        // console.log(
        //   `%c[API Queue Stats]`,
        //   'color: #9C27B0; font-weight: bold',
        //   `\n  Total: ${this.stats.totalRequests}`,
        //   `\n  Completed: ${this.stats.completedRequests}`,
        //   `\n  Failed: ${this.stats.failedRequests}`,
        //   `\n  Retried: ${this.stats.retriedRequests}`,
        //   `\n  Queued: ${this.stats.queuedRequests}`,
        // );
    }
    /**
     * Get shortened URL for logging (remove base URL)
     */
    getShortUrl(fullUrl) {
        try {
            const url = new URL(fullUrl);
            return url.pathname + url.search;
        }
        catch (_a) {
            return fullUrl;
        }
    }
    /**
     * Get current queue statistics (for monitoring)
     */
    getStats() {
        return Object.assign({}, this.stats);
    }
    /**
     * Reset statistics (useful for testing)
     */
    resetStats() {
        this.stats = {
            totalRequests: 0,
            completedRequests: 0,
            failedRequests: 0,
            queuedRequests: 0,
            retriedRequests: 0,
        };
    }
    /**
     * Manually update token availability status
     * Call this method after user login or logout
     */
    updateTokenStatus() {
        this.checkTokenAvailability();
    }
    /**
     * Get current token availability status
     */
    isTokenCurrentlyAvailable() {
        return this.isTokenAvailable;
    }
}
SequentialApiInterceptor.ɵfac = function SequentialApiInterceptor_Factory(t) { return new (t || SequentialApiInterceptor)(_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵinject"](_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_1__.LocalStorageService)); };
SequentialApiInterceptor.ɵprov = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdefineInjectable"]({ token: SequentialApiInterceptor, factory: SequentialApiInterceptor.ɵfac });


/***/ }),

/***/ 53308:
/*!*******************************************************************!*\
  !*** ./src/app/@core/interceptors/session-expired.interceptor.ts ***!
  \*******************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SessionExpiredInterceptor": function() { return /* binding */ SessionExpiredInterceptor; }
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 58538);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ 72072);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs/operators */ 32812);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../environments/environment */ 24766);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _api_auth_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../api/auth.service */ 20586);





/**
 * Detects a 401 response from either the admission (microservice) token
 * or the monolith token and forces logout with a session-expired notice,
 * since either token expiring independently means the session is no longer valid.
 */
class SessionExpiredInterceptor {
    constructor(authService) {
        this.authService = authService;
        this.PUBLIC_ENDPOINTS = [
            '/authless/',
            '/captcha',
            '/validate-captcha',
            '/register/',
            '/check-email',
            '/email/send-verification',
            '/email/resend-verification',
            '/login-admission/customer/auth/login-direct',
            '/login-admission/login/token',
            '/login/token',
            '/login-by-token',
        ];
    }
    intercept(request, next) {
        const url = request.url.toLowerCase();
        const isPublicEndpoint = this.PUBLIC_ENDPOINTS.some((pattern) => url.includes(pattern));
        return next.handle(request).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.catchError)((error) => {
            if (!isPublicEndpoint && error.status === 401) {
                return (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.from)(this.authService.getToken().toPromise()).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.switchMap)((token) => {
                    // Don't kick out local dummy sessions when real APIs return 401
                    if (!(_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.local && this.authService.isDummyLocalSession(token))) {
                        this.authService.forceLogoutSessionExpired();
                    }
                    throw error;
                }));
            }
            throw error;
        }));
    }
}
SessionExpiredInterceptor.ɵfac = function SessionExpiredInterceptor_Factory(t) { return new (t || SessionExpiredInterceptor)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_api_auth_service__WEBPACK_IMPORTED_MODULE_1__.AuthService)); };
SessionExpiredInterceptor.ɵprov = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjectable"]({ token: SessionExpiredInterceptor, factory: SessionExpiredInterceptor.ɵfac });


/***/ }),

/***/ 39313:
/*!************************************************!*\
  !*** ./src/app/@core/mock/mock-data.module.ts ***!
  \************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MockDataModule": function() { return /* binding */ MockDataModule; }
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _users_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./users.service */ 31174);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 42741);



const SERVICES = [
    _users_service__WEBPACK_IMPORTED_MODULE_0__.UserService,
];
class MockDataModule {
    static forRoot() {
        return {
            ngModule: MockDataModule,
            providers: [
                ...SERVICES,
            ],
        };
    }
}
MockDataModule.ɵfac = function MockDataModule_Factory(t) { return new (t || MockDataModule)(); };
MockDataModule.ɵmod = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({ type: MockDataModule });
MockDataModule.ɵinj = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({ providers: [
        ...SERVICES,
    ], imports: [[
            _angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule,
        ]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](MockDataModule, { imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule] }); })();


/***/ }),

/***/ 31174:
/*!*********************************************!*\
  !*** ./src/app/@core/mock/users.service.ts ***!
  \*********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UserService": function() { return /* binding */ UserService; }
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 267);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 42741);


class UserService {
    constructor() {
        this.time = new Date;
        this.users = {
            nick: { name: 'Nick Jones', picture: 'assets/images/nick.png' },
            eva: { name: 'Eva Moor', picture: 'assets/images/eva.png' },
            jack: { name: 'Jack Williams', picture: 'assets/images/jack.png' },
            lee: { name: 'Lee Wong', picture: 'assets/images/lee.png' },
            alan: { name: 'Alan Thompson', picture: 'assets/images/alan.png' },
            kate: { name: 'Kate Martinez', picture: 'assets/images/kate.png' },
        };
        this.types = {
            mobile: 'mobile',
            home: 'home',
            work: 'work',
        };
        this.contacts = [
            { user: this.users.nick, type: this.types.mobile },
            { user: this.users.eva, type: this.types.home },
            { user: this.users.jack, type: this.types.mobile },
            { user: this.users.lee, type: this.types.mobile },
            { user: this.users.alan, type: this.types.home },
            { user: this.users.kate, type: this.types.work },
        ];
        this.recentUsers = [
            { user: this.users.alan, type: this.types.home, time: this.time.setHours(21, 12) },
            { user: this.users.eva, type: this.types.home, time: this.time.setHours(17, 45) },
            { user: this.users.nick, type: this.types.mobile, time: this.time.setHours(5, 29) },
            { user: this.users.lee, type: this.types.mobile, time: this.time.setHours(11, 24) },
            { user: this.users.jack, type: this.types.mobile, time: this.time.setHours(10, 45) },
            { user: this.users.kate, type: this.types.work, time: this.time.setHours(9, 42) },
            { user: this.users.kate, type: this.types.work, time: this.time.setHours(9, 31) },
            { user: this.users.jack, type: this.types.mobile, time: this.time.setHours(8, 0) },
        ];
    }
    getUsers() {
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)(this.users);
    }
    getContacts() {
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)(this.contacts);
    }
    getRecentUsers() {
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)(this.recentUsers);
    }
}
UserService.ɵfac = function UserService_Factory(t) { return new (t || UserService)(); };
UserService.ɵprov = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({ token: UserService, factory: UserService.ɵfac });


/***/ }),

/***/ 56955:
/*!**********************************************!*\
  !*** ./src/app/@core/module-import-guard.ts ***!
  \**********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "throwIfAlreadyLoaded": function() { return /* binding */ throwIfAlreadyLoaded; }
/* harmony export */ });
function throwIfAlreadyLoaded(parentModule, moduleName) {
    if (parentModule) {
        throw new Error(`${moduleName} has already been loaded. Import Core modules in the AppModule only.`);
    }
}


/***/ }),

/***/ 99858:
/*!**************************************************!*\
  !*** ./src/app/@core/utils/analytics.service.ts ***!
  \**************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AnalyticsService": function() { return /* binding */ AnalyticsService; }
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs/operators */ 63305);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 16274);





class AnalyticsService {
    constructor(location, router) {
        this.location = location;
        this.router = router;
        this.enabled = false;
    }
    trackPageViews() {
        if (this.enabled) {
            this.router.events.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_0__.filter)((event) => event instanceof _angular_router__WEBPACK_IMPORTED_MODULE_1__.NavigationEnd))
                .subscribe(() => {
                ga('send', { hitType: 'pageview', page: this.location.path() });
            });
        }
    }
    trackEvent(eventName) {
        if (this.enabled) {
            ga('send', 'event', eventName);
        }
    }
}
AnalyticsService.ɵfac = function AnalyticsService_Factory(t) { return new (t || AnalyticsService)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_angular_common__WEBPACK_IMPORTED_MODULE_3__.Location), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_1__.Router)); };
AnalyticsService.ɵprov = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({ token: AnalyticsService, factory: AnalyticsService.ɵfac });


/***/ }),

/***/ 95698:
/*!***********************************************!*\
  !*** ./src/app/@core/utils/config.service.ts ***!
  \***********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ConfigService": function() { return /* binding */ ConfigService; }
/* harmony export */ });
/* harmony import */ var _analytics_analytics_identity__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../analytics/analytics-identity */ 72425);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../environments/environment */ 24766);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 29923);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 42741);




class ConfigService {
    constructor(injector) {
        this.userStatus = new rxjs__WEBPACK_IMPORTED_MODULE_2__.BehaviorSubject('offline');
        this.themes = ['ff0000', 'ffa500', 'ffff00', '0064ff', '3a61d0', '4b0082', '0000ff', '230610', '120308'];
        ConfigService.injector = injector;
        this.initConfig();
    }
    initConfig() {
        this.config = _environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment;
        this.setApiUrl(this.config.api.url, this.config.api.secure);
        this.setNotificationConfig('notification.onesignal.appId', this.config.notification.onesignal.appId);
        this.setNotificationConfig('notification.onesignal.safari_web_id', this.config.notification.onesignal.safari_web_id);
        this.setPayportalConfig('payportal.url', this.config.payportal.url);
        this.setExportConfig('export.url', this.config.export.url);
        this.setExportConfig('export.secure', this.config.export.secure);
        this.setUploadUrl(this.config.upload.url, this.config.upload.secure);
        this.setExportUrl(this.config.export.url, this.config.export.secure);
        this.setWebSocketUrl(this.config.webSocket.url, this.config.webSocket.secure);
        this.setSystemUrl(this.config.system.url, this.config.system.secure);
        this.setSurveyUrl(this.config.survey.url, this.config.survey.secure);
        this.setSupportConfig(this.config.support);
    }
    setConfig(key, value) {
        (0,_analytics_analytics_identity__WEBPACK_IMPORTED_MODULE_0__.notifyAnalyticsIdentityChanged)();
        localStorage.setItem(key, value);
    }
    unsetConfig(key) {
        (0,_analytics_analytics_identity__WEBPACK_IMPORTED_MODULE_0__.notifyAnalyticsIdentityChanged)();
        localStorage.removeItem(key);
    }
    getConfig(key) {
        return localStorage.getItem(key);
    }
    setExportConfig(key, value) {
        (0,_analytics_analytics_identity__WEBPACK_IMPORTED_MODULE_0__.notifyAnalyticsIdentityChanged)();
        localStorage.setItem(key, value);
    }
    setNotificationConfig(key, value) {
        (0,_analytics_analytics_identity__WEBPACK_IMPORTED_MODULE_0__.notifyAnalyticsIdentityChanged)();
        localStorage.setItem(key, value);
    }
    setPayportalConfig(key, value) {
        (0,_analytics_analytics_identity__WEBPACK_IMPORTED_MODULE_0__.notifyAnalyticsIdentityChanged)();
        localStorage.setItem(key, value);
    }
    getOneSignalAppId() {
        return this.getConfig('notification.onesignal.appId');
    }
    getOneSignalSafariWebId() {
        return this.getConfig('notification.onesignal.safari_web_id');
    }
    setUrl(url, secure = false) {
        const protocol = secure ? 'https://' : 'http://';
        return protocol + url;
    }
    setApiUrl(url, secure = false) {
        this.setConfig('api.url', this.setUrl(url, secure));
        this.setConfig('api.secure', secure ? 'true' : 'false');
        this.setConfig('api.hostname', url);
    }
    setUploadUrl(url, secure = false) {
        this.setConfig('upload.url', this.setUrl(url, secure));
        this.setConfig('upload.secure', secure ? 'true' : 'false');
        this.setConfig('upload.hostname', url);
    }
    setExportUrl(url, secure = false) {
        this.setConfig('export.url', this.setUrl(url, secure));
        this.setConfig('export.secure', secure ? 'true' : 'false');
    }
    setWebSocketUrl(url, secure = false) {
        this.setConfig('web_socket.url', (secure ? 'wss://' : 'ws://') + url);
    }
    setSystemUrl(url, secure = false) {
        this.setConfig('system.hostname', url);
        if (url.includes('sokrates.xyz')) {
            url += ':4430';
        }
        this.setConfig('system.url', this.setUrl(url, secure));
        this.setConfig('system.secure', secure ? 'true' : 'false');
    }
    setSurveyUrl(url, secure = false) {
        const protocol = secure ? 'https://' : 'http://';
        this.setConfig('survey.url', protocol + url);
        this.setConfig('survey.secure', secure ? 'true' : 'false');
        this.setConfig('survey.hostname', url);
    }
    setClientUrl(url, secure = false) {
        this.setConfig('client.url', this.setUrl(url, secure));
        this.setConfig('client.secure', secure ? 'true' : 'false');
    }
    setClientHostname(hostname) {
        this.setConfig('client.hostname', hostname);
    }
    /**
     * Monolith (PHP) host for this tenant, derived from the admission origin:
     * strada.admission.sokrates.co.id -> strada.api.sokrates.co.id (+ :4430 on sokrates.xyz).
     */
    deriveClientHost(origin) {
        let host = origin.replace(/^https?:\/\//, '');
        if (host.includes('admission')) {
            host = host.replace('admission', 'api');
        }
        // sebelum set config client url, pastikan untuk tambahin port 4430
        if (host.includes('sokrates.xyz')) {
            host += ':4430';
        }
        return host;
    }
    /**
     * Returns client.url, rebuilding it from location.origin if it has been wiped from localStorage
     * (e.g. by LocalStorageService.clear() when a route guard fails right after login).
     */
    getClientUrl() {
        const clientUrl = this.getConfig('client.url');
        if (clientUrl) {
            return clientUrl;
        }
        const origin = location.origin;
        if (!this.getConfig('client.hostname')) {
            this.setClientHostname(origin.replace(/^https?:\/\//, ''));
        }
        this.setClientUrl(this.deriveClientHost(origin), true);
        return this.getConfig('client.url');
    }
    getUploadUrl(product = null, url) {
        return `${this.getConfig('upload.url')}/${product}${url}`;
    }
    getExportUrl(url) {
        return `${this.getConfig('export.url')}${url}`;
    }
    getApiUrl(service = null, url) {
        // if (service.includes('admission-http')) {
        //   return `http://localhost:3000/${service}${url}`;
        // }
        return `${this.getConfig('api.url')}/${service}${url}`;
    }
    initTenant(tenant) {
        if (!tenant) {
            return;
        }
        this.setConfig('client.name', tenant.name);
        this.setConfig('client.uuid', tenant.tenant_uuid);
    }
    initLogo(tenantUuid, logo) {
        if (!logo) {
            logo = `https://files.sokrates.co.id/pri/image/tenant/logo/${tenantUuid}.png`;
        }
        this.setConfig('client.logo', logo);
        return logo;
    }
    initTheme(themes = null) {
        if (typeof themes === 'string') {
            themes = JSON.parse(themes);
        }
        if (!themes) {
            // themes = JSON.parse(this.getConfig('client.themes')) ?? this.themes;
            themes = this.themes;
        }
        // // validate theme exists
        // const theme = this.themes.find(i => i === name) ?? 'default';
        this.setConfig('client.themes', JSON.stringify(themes));
        const colorLevel = 9; // 9 warna, warna ke 5 itu primary
        for (let i = 1; i <= colorLevel; i++) {
            document.documentElement.style.setProperty(`--color-primary-${i}00`, `#${themes[i - 1]}`);
        }
    }
    getCurrentStatus() {
        return this.userStatus.getValue();
    }
    setUserStatus(status) {
        this.userStatus.next(status);
    }
    setSupportConfig(support) {
        if (!support) {
            return;
        }
        this.setConfig('support.src', this.setUrl(support.src, support.secure));
        this.setConfig('support.jwtKey', support.jwtKey);
        this.setConfig('support.product', support.product);
        this.setConfig('support.apiUrl', this.setUrl(support.apiUrl, support.secure));
        this.setConfig('support.wsUrl', (support.secure ? 'wss://' : 'ws://') + support.wsUrl);
        this.setConfig('support.requiredTask', support.requiredTask);
    }
}
ConfigService.localStorage = {
    token: 'auth.token',
    token_real: 'auth.token_real',
    token_monolith: 'auth.token_monolith',
    token_expires_in: 'auth.token_expires_in',
};
ConfigService.ɵfac = function ConfigService_Factory(t) { return new (t || ConfigService)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinject"](_angular_core__WEBPACK_IMPORTED_MODULE_3__.Injector)); };
ConfigService.ɵprov = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjectable"]({ token: ConfigService, factory: ConfigService.ɵfac, providedIn: 'root' });


/***/ }),

/***/ 95779:
/*!*********************************************!*\
  !*** ./src/app/@core/utils/file.service.ts ***!
  \*********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FileService": function() { return /* binding */ FileService; }
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 65353);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! sweetalert2 */ 3420);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common/http */ 31887);
/* harmony import */ var _api_api_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../api/api.service */ 66948);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @nebular/theme */ 53881);






class FileService {
    constructor(http, apiService, toastrService) {
        this.http = http;
        this.apiService = apiService;
        this.toastrService = toastrService;
        this.service = 'file';
    }
    /**
     * convert url / base64 to File
     * @param url
     * @param filename
     * @param mimeType
     */
    urlToFile(url, filename, mimeType) {
        return fetch(url)
            .then((res) => res.blob())
            .then((blob) => new File([blob], filename, { type: mimeType }));
    }
    uploadFile(s3, file) {
        return this.http.put(s3.signed_url, file);
    }
    uploadMultipleS3(signedUrls, files) {
        const filteredFiles = files.filter((file) => {
            return file instanceof File || file instanceof Blob;
        });
        for (const signedUrl of signedUrls) {
            for (const file of filteredFiles) {
                if (file.name !== signedUrl.name) {
                    continue;
                }
                this.uploadFile(signedUrl.url, file);
            }
        }
    }
    downloadFile(url) {
        return this.http.get(url, { responseType: 'blob' });
    }
    uploadS3Sync(signedUrl, file, hideNotification = false) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__awaiter)(this, void 0, void 0, function* () {
            let isSuccess = false;
            // coba dilepas dulu yang ada optionsnya
            // if (!environment.local) {
            //   const options = { headers: { 'Content-Type': file.type, 'x-amz-acl': 'public-read' } };
            //   await this.http.put<any>(signedUrl, file, options)
            //     .toPromise()
            //     .then(res => {
            //       isSuccess = true;
            //       if (!hideNotification) {
            //         this.toastrService.success(file.name, 'File success to upload');
            //       }
            //     })
            //     .catch(err => {
            //       isSuccess = false;
            //       if (!hideNotification) {
            //         this.toastrService.danger(file.name, 'File failed to upload');
            //       }
            //     });
            // } else {
            yield this.http
                .put(signedUrl, file)
                .toPromise()
                .then((res) => {
                isSuccess = true;
                if (!hideNotification) {
                    this.toastrService.success(file.name, 'File success to upload');
                }
            })
                .catch((err) => {
                isSuccess = false;
                if (!hideNotification) {
                    this.toastrService.danger(file.name, 'File failed to upload');
                }
            });
            // }
            return isSuccess;
        });
    }
    /**
     * Verify if file exists in S3 after upload
     * @param signedUrl - The signed URL used for upload (will be stripped of query params to get file URL)
     * @returns Promise<boolean> - true if file exists, false otherwise
     */
    verifyS3Upload(signedUrl) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__awaiter)(this, void 0, void 0, function* () {
            try {
                // Remove query parameters to get the actual file URL
                const fileUrl = signedUrl.split('?')[0];
                // Perform HEAD request to check if file exists
                yield this.http.head(fileUrl, { observe: 'response' }).toPromise();
                return true;
            }
            catch (err) {
                // File doesn't exist or error occurred
                return false;
            }
        });
    }
    getFilesSignedUrls(data) {
        return this.apiService.post(this.service, `/image-upload/v1`, data);
    }
    uploadFilesS3(files, path, secure = false) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__awaiter)(this, void 0, void 0, function* () {
            sweetalert2__WEBPACK_IMPORTED_MODULE_0___default().fire({
                title: 'Uploading Files',
                showConfirmButton: false,
                showCancelButton: false,
                allowOutsideClick: false,
            });
            sweetalert2__WEBPACK_IMPORTED_MODULE_0___default().showLoading();
            const uploadedFiles = [];
            try {
                for (const file of files) {
                    const res = yield this.uploadFileS3(file, path, secure);
                    const uploadedFile = {
                        name: res['name'],
                        type: res['type'],
                        path: res['path'],
                        url: res['url'],
                        status: res['status'],
                    };
                    uploadedFiles.push(uploadedFile);
                }
                return uploadedFiles;
            }
            catch (e) {
            }
            finally {
                sweetalert2__WEBPACK_IMPORTED_MODULE_0___default().close();
            }
        });
    }
    uploadFileS3(file, path, secure = false) {
        return new Promise((resolve, reject) => (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__awaiter)(this, void 0, void 0, function* () {
            const value = {
                name: file.name,
                type: file.type,
                path: path,
                secure: file.type.includes('application/vnd.openxmlformats-officedocument') || file.type.includes('application/pdf')
                    ? false
                    : secure,
            };
            yield this.getFilesSignedUrls(value).subscribe((response) => (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__awaiter)(this, void 0, void 0, function* () {
                file['url'] = response.data.url.substring(0, response.data.url.search(/\?/));
                file['path'] = response.data.path;
                file['status'] = yield this.uploadS3Sync(response.data.url, file);
                resolve(file);
            }), (error) => {
                file['status'] = false;
                resolve(file);
            });
        }));
    }
}
FileService.ɵfac = function FileService_Factory(t) { return new (t || FileService)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_4__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinject"](_api_api_service__WEBPACK_IMPORTED_MODULE_1__.ApiService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_5__.NbToastrService)); };
FileService.ɵprov = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjectable"]({ token: FileService, factory: FileService.ɵfac });


/***/ }),

/***/ 28801:
/*!**************************************!*\
  !*** ./src/app/@core/utils/index.ts ***!
  \**************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AnalyticsService": function() { return /* reexport safe */ _analytics_service__WEBPACK_IMPORTED_MODULE_0__.AnalyticsService; },
/* harmony export */   "SeoService": function() { return /* reexport safe */ _seo_service__WEBPACK_IMPORTED_MODULE_1__.SeoService; }
/* harmony export */ });
/* harmony import */ var _analytics_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./analytics.service */ 99858);
/* harmony import */ var _seo_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./seo.service */ 97542);




/***/ }),

/***/ 78200:
/*!*************************************************************!*\
  !*** ./src/app/@core/utils/list-pagination-dock.service.ts ***!
  \*************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ListPaginationDockService": function() { return /* binding */ ListPaginationDockService; }
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 29923);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 42741);


/** Parks list pagination in the fixed app footer while a page is active. */
class ListPaginationDockService {
    constructor() {
        this.stateSubject = new rxjs__WEBPACK_IMPORTED_MODULE_0__.BehaviorSubject(null);
        this.state$ = this.stateSubject.asObservable();
    }
    publish(state) {
        this.stateSubject.next(state);
    }
    clear() {
        this.stateSubject.next(null);
    }
    requestPage(page) {
        const state = this.stateSubject.value;
        if (!state) {
            return;
        }
        state.onPageChange(page);
    }
}
ListPaginationDockService.ɵfac = function ListPaginationDockService_Factory(t) { return new (t || ListPaginationDockService)(); };
ListPaginationDockService.ɵprov = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({ token: ListPaginationDockService, factory: ListPaginationDockService.ɵfac, providedIn: 'root' });


/***/ }),

/***/ 74216:
/*!******************************************************!*\
  !*** ./src/app/@core/utils/local-storage.service.ts ***!
  \******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LocalStorageService": function() { return /* binding */ LocalStorageService; }
/* harmony export */ });
/* harmony import */ var _analytics_analytics_identity__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../analytics/analytics-identity */ 72425);
/* harmony import */ var rxjs_internal_compatibility__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/internal-compatibility */ 76434);
/* harmony import */ var rxjs_internal_compatibility__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs/internal-compatibility */ 76283);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ 7535);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs/operators */ 88561);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs/operators */ 72072);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var ngforage__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ngforage */ 61192);
/* harmony import */ var _config_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./config.service */ 95698);







class LocalStorageService {
    constructor(ngf, cache, configService) {
        this.ngf = ngf;
        this.cache = cache;
        this.configService = configService;
        this.cache.cacheTime = 1000 * 60 * 60;
    }
    /**
     *
     * @param key
     * @param value
     * @returns {string}
     */
    setItem(key, value) {
        return (0,rxjs_internal_compatibility__WEBPACK_IMPORTED_MODULE_2__.fromPromise)(this.ngf.setItem(key, value).then(storedValue => { (0,_analytics_analytics_identity__WEBPACK_IMPORTED_MODULE_0__.notifyAnalyticsIdentityChanged)(); return storedValue; }));
    }
    /**
     *
     * @param key
     * @returns {string}
     */
    getItem(key) {
        return (0,rxjs_internal_compatibility__WEBPACK_IMPORTED_MODULE_2__.fromPromise)(this.ngf.getItem(key));
    }
    /**
     *
     * @param key
     */
    getCachedItem(key) {
        return this.cache.getCached(key)
            .then((r) => {
            if (!r.hasData || r.expired) {
                return null;
            }
            return r.data;
        });
    }
    /**
     *
     * @param key
     * @returns {string}
     */
    removeItem(key) {
        return (0,rxjs_internal_compatibility__WEBPACK_IMPORTED_MODULE_2__.fromPromise)(this.ngf.removeItem(key).then(storedValue => { (0,_analytics_analytics_identity__WEBPACK_IMPORTED_MODULE_0__.notifyAnalyticsIdentityChanged)(); return storedValue; }));
    }
    localStorageCacheHttp(url, params = null) {
        let newUrl = url;
        if (params) {
            newUrl += '###' + JSON.stringify(params);
        }
        return (0,rxjs_internal_compatibility__WEBPACK_IMPORTED_MODULE_3__.pipe)((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.map)(res => {
            this.setItem(newUrl, res);
            return res;
        }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.catchError)(err => {
            return this.getItem(newUrl)
                .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.map)(res => {
                if (res === null) {
                    throw (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.throwError)(err);
                }
                res['cache'] = true;
                return res;
            }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.catchError)(() => {
                return (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.throwError)(err);
            }));
        }));
    }
    clear() {
        this.ngf.clear().then(() => { (0,_analytics_analytics_identity__WEBPACK_IMPORTED_MODULE_0__.notifyAnalyticsIdentityChanged)(); });
        (0,_analytics_analytics_identity__WEBPACK_IMPORTED_MODULE_0__.notifyAnalyticsIdentityChanged)();
        // client.* is tenant config (monolith url, hostname, logo, themes), not session data.
        // initConfig() does not restore it, and the tenant lookup only runs when the login page is created,
        // so keep it across clear() instead of losing it until the next full reload.
        const clientConfig = {};
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith('client.')) {
                clientConfig[key] = localStorage.getItem(key);
            }
        }
        localStorage.clear();
        Object.keys(clientConfig).forEach((key) => localStorage.setItem(key, clientConfig[key]));
        this.configService.initConfig();
    }
}
LocalStorageService.ɵfac = function LocalStorageService_Factory(t) { return new (t || LocalStorageService)(_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵinject"](ngforage__WEBPACK_IMPORTED_MODULE_8__.NgForage), _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵinject"](ngforage__WEBPACK_IMPORTED_MODULE_8__.NgForageCache), _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵinject"](_config_service__WEBPACK_IMPORTED_MODULE_1__.ConfigService)); };
LocalStorageService.ɵprov = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineInjectable"]({ token: LocalStorageService, factory: LocalStorageService.ɵfac, providedIn: 'root' });


/***/ }),

/***/ 97542:
/*!********************************************!*\
  !*** ./src/app/@core/utils/seo.service.ts ***!
  \********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SeoService": function() { return /* binding */ SeoService; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ 63305);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs/operators */ 27194);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 6006);








class SeoService {
    constructor(router, document, platformId) {
        this.router = router;
        this.destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_0__.Subject();
        this.isBrowser = (0,_angular_common__WEBPACK_IMPORTED_MODULE_1__.isPlatformBrowser)(platformId);
        this.dom = document;
        if (this.isBrowser) {
            this.createCanonicalTag();
        }
    }
    ngOnDestroy() {
        this.destroy$.next();
        this.destroy$.complete();
    }
    createCanonicalTag() {
        this.linkCanonical = this.dom.createElement('link');
        this.linkCanonical.setAttribute('rel', 'canonical');
        this.dom.head.appendChild(this.linkCanonical);
        this.linkCanonical.setAttribute('href', this.getCanonicalUrl());
    }
    trackCanonicalChanges() {
        if (!this.isBrowser) {
            return;
        }
        this.router.events.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.filter)((event) => event instanceof _angular_router__WEBPACK_IMPORTED_MODULE_3__.NavigationEnd), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.takeUntil)(this.destroy$))
            .subscribe(() => {
            this.linkCanonical.setAttribute('href', this.getCanonicalUrl());
        });
    }
    getCanonicalUrl() {
        return this.dom.location.origin + this.dom.location.pathname;
    }
}
SeoService.ɵfac = function SeoService_Factory(t) { return new (t || SeoService)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_3__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_6__.NB_DOCUMENT), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_angular_core__WEBPACK_IMPORTED_MODULE_5__.PLATFORM_ID)); };
SeoService.ɵprov = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjectable"]({ token: SeoService, factory: SeoService.ɵfac });


/***/ }),

/***/ 32156:
/*!******************************************************!*\
  !*** ./src/app/@core/utils/step-tip-dock.service.ts ***!
  \******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StepTipDockService": function() { return /* binding */ StepTipDockService; }
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 29923);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 6006);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 42741);


/** Shared dock for the candidate "Tahukah kamu" tip icon next to the page-bar calendar. */
class StepTipDockService {
    constructor() {
        this.dockedSubject = new rxjs__WEBPACK_IMPORTED_MODULE_0__.BehaviorSubject(false);
        this.docked$ = this.dockedSubject.asObservable();
        this.openSubject = new rxjs__WEBPACK_IMPORTED_MODULE_1__.Subject();
        this.openRequest$ = this.openSubject.asObservable();
    }
    dock() {
        this.dockedSubject.next(true);
    }
    undock() {
        this.dockedSubject.next(false);
    }
    requestOpen() {
        this.undock();
        this.openSubject.next();
    }
}
StepTipDockService.ɵfac = function StepTipDockService_Factory(t) { return new (t || StepTipDockService)(); };
StepTipDockService.ɵprov = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({ token: StepTipDockService, factory: StepTipDockService.ɵfac, providedIn: 'root' });


/***/ }),

/***/ 84055:
/*!************************************************!*\
  !*** ./src/app/@core/utils/updater.service.ts ***!
  \************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "NewVersionCheckerService": function() { return /* binding */ NewVersionCheckerService; }
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 65353);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 73744);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! sweetalert2 */ 3420);
/* harmony import */ var sweetalert2__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(sweetalert2__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_service_worker__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/service-worker */ 47699);





class NewVersionCheckerService {
    constructor(swUpdate, zone) {
        this.swUpdate = swUpdate;
        this.zone = zone;
        this.isNewVersionAvailable = false;
        this.intervalSource = (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.interval)(1 * 60 * 1000); // every 1 minute
        this.checkForUpdate();
        this.swUpdate.activated.subscribe(() => {
            this.isNewVersionAvailable = false;
        });
    }
    checkForUpdate() {
        var _a;
        (_a = this.intervalSubscription) === null || _a === void 0 ? void 0 : _a.unsubscribe();
        if (!this.swUpdate.isEnabled) {
            return;
        }
        this.zone.runOutsideAngular(() => {
            this.intervalSubscription = this.intervalSource.subscribe(() => (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__awaiter)(this, void 0, void 0, function* () {
                try {
                    yield this.swUpdate.checkForUpdate();
                    this.swUpdate.available.subscribe(() => {
                        this.isNewVersionAvailable = true;
                        this.showUpdateAlert();
                    });
                }
                catch (error) {
                    console.error('Failed to check for updates:', error);
                }
            }));
        });
    }
    showUpdateAlert() {
        sweetalert2__WEBPACK_IMPORTED_MODULE_0___default().fire({
            title: 'New Version Available',
            text: 'A new version of the application is available. Reload to update?',
            icon: 'info',
            showCancelButton: true,
            confirmButtonText: 'Reload',
            cancelButtonText: 'Later',
            reverseButtons: true,
        }).then((result) => {
            if (result.isConfirmed) {
                this.applyUpdate();
            }
        });
    }
    applyUpdate() {
        this.swUpdate.activateUpdate()
            .then(() => window.location.href = window.location.href + '?reload=' + new Date().getTime())
            .catch(error => console.error('Failed to apply updates:', error));
    }
}
NewVersionCheckerService.ɵfac = function NewVersionCheckerService_Factory(t) { return new (t || NewVersionCheckerService)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinject"](_angular_service_worker__WEBPACK_IMPORTED_MODULE_4__.SwUpdate), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinject"](_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgZone)); };
NewVersionCheckerService.ɵprov = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjectable"]({ token: NewVersionCheckerService, factory: NewVersionCheckerService.ɵfac, providedIn: 'root' });


/***/ }),

/***/ 28035:
/*!**************************************************************!*\
  !*** ./src/app/@theme/components/footer/footer.component.ts ***!
  \**************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FooterComponent": function() { return /* binding */ FooterComponent; }
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 6006);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs/operators */ 27194);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _core_utils_list_pagination_dock_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../@core/utils/list-pagination-dock.service */ 78200);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _pagination_pagination_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../pagination/pagination.component */ 91301);






function FooterComponent_div_4_Template(rf, ctx) { if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "skr-pagination", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("pageChange", function FooterComponent_div_4_Template_skr_pagination_pageChange_1_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r3); const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](); return ctx_r2.onPageChange($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    const page_r1 = ctx.ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("currentPage", page_r1.currentPage)("totalElements", page_r1.totalElements)("pageSize", page_r1.pageSize)("showTotal", page_r1.showTotal);
} }
class FooterComponent {
    constructor(listPaginationDock, ref) {
        this.listPaginationDock = listPaginationDock;
        this.ref = ref;
        this.pagination = null;
        this.destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_3__.Subject();
    }
    ngOnInit() {
        this.listPaginationDock.state$
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.takeUntil)(this.destroy$))
            .subscribe((state) => {
            this.pagination = state;
            this.ref.markForCheck();
        });
    }
    ngOnDestroy() {
        this.destroy$.next();
        this.destroy$.complete();
    }
    onPageChange(page) {
        this.listPaginationDock.requestPage(page);
    }
}
FooterComponent.ɵfac = function FooterComponent_Factory(t) { return new (t || FooterComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_core_utils_list_pagination_dock_service__WEBPACK_IMPORTED_MODULE_0__.ListPaginationDockService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_2__.ChangeDetectorRef)); };
FooterComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({ type: FooterComponent, selectors: [["skr-footer"]], decls: 8, vars: 1, consts: [[1, "created-by"], ["href", "https://sokrates.id", "target", "_blank", "rel", "noopener noreferrer"], ["class", "footer-pagination", 4, "ngIf"], [1, "version"], ["href", "https://changelog.sokrates.co.id", "target", "_blank", "rel", "noopener noreferrer", 1, "glass-pill-btn"], [1, "footer-pagination"], [3, "currentPage", "totalElements", "pageSize", "showTotal", "pageChange"]], template: function FooterComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, " Powered by ");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "a", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "Sokrates");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](4, FooterComponent_div_4_Template, 2, 4, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "span", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "a", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7, "v-next");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.pagination);
    } }, directives: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.NgIf, _pagination_pagination_component__WEBPACK_IMPORTED_MODULE_1__.PaginationComponent], styles: ["@import url(\"https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap\");\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n.nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%] {\n  margin: 0;\n  border-radius: 0.75rem;\n  overflow: visible;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  border-radius: 0.75rem;\n  transition: background-color 0.18s ease;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover, .nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .menu-item.active[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  transform: none;\n}\nbody[_ngcontent-%COMP%], nb-layout[_ngcontent-%COMP%], .menu-sidebar[_ngcontent-%COMP%], .nb-theme-default[_ngcontent-%COMP%] {\n  font-family: \"Inter\", sans-serif !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-layout[_ngcontent-%COMP%] {\n  padding-top: 0 !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-layout-header[_ngcontent-%COMP%], .nb-theme-default[_ngcontent-%COMP%]   nb-layout-header.fixed[_ngcontent-%COMP%] {\n  top: 0 !important;\n  backdrop-filter: blur(10px) saturate(140%) !important;\n  -webkit-backdrop-filter: blur(10px) saturate(140%) !important;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.9) !important;\n  overflow: visible !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-layout-header[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%] {\n  padding-top: 0 !important;\n  padding-bottom: 0 !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%], .nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .main-container[_ngcontent-%COMP%], .nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .main-container.main-container-fixed[_ngcontent-%COMP%] {\n  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   nb-menu[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   .menu-title[_ngcontent-%COMP%], .nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   nb-menu[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  transition: opacity 0.2s ease !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-layout-footer[_ngcontent-%COMP%] {\n  height: 3rem !important;\n  display: flex !important;\n  align-items: center !important;\n  backdrop-filter: blur(10px) saturate(140%) !important;\n  -webkit-backdrop-filter: blur(10px) saturate(140%) !important;\n  border-top: 1px solid rgba(255, 255, 255, 0.9) !important;\n  background: #ffffff !important;\n  box-shadow: 0 -2px 12px rgba(14, 51, 71, 0.06) !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   .glass-pill-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  box-sizing: border-box;\n  min-height: 30px;\n  padding: 5px 14px;\n  border-radius: 18px;\n  border: 1.5px solid rgba(153, 197, 230, 0.9);\n  background: rgba(255, 255, 255, 0.72);\n  color: #0e3347;\n  font-family: var(--font-family-primary);\n  font-size: 12px;\n  font-weight: var(--font-weight-medium);\n  text-decoration: none;\n  white-space: nowrap;\n  cursor: pointer;\n  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.95) inset, 0 1px 5px rgba(0, 0, 0, 0.06);\n  transition: all 0.22s ease;\n}\n.nb-theme-default[_ngcontent-%COMP%]   .glass-pill-btn[_ngcontent-%COMP%]:hover {\n  border-color: rgba(26, 152, 208, 0.5);\n  background: rgba(255, 255, 255, 0.88);\n  color: #1a98d0;\n  backdrop-filter: blur(18px) saturate(180%);\n  -webkit-backdrop-filter: blur(18px) saturate(180%);\n  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.95) inset, 0 0 0 1px rgba(255, 255, 255, 0.4) inset, 0 6px 24px rgba(14, 51, 71, 0.16), 0 2px 8px rgba(0, 0, 0, 0.06);\n  transform: translateY(-2px) scale(1.03);\n}\n.nb-theme-default[_ngcontent-%COMP%]   .glass-pill-btn[_ngcontent-%COMP%]:active {\n  transform: scale(0.97);\n}\n.nb-theme-default[_ngcontent-%COMP%]   .glass-pill-btn[_ngcontent-%COMP%]:focus {\n  outline: none;\n}\n\n  nb-layout-footer,   nb-layout-footer.fixed {\n  z-index: 10 !important;\n}\n\n.nb-theme-default   [_nghost-%COMP%] {\n  width: 100%;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  grid-gap: 0.75rem;\n  gap: 0.75rem;\n  flex-wrap: nowrap;\n  font-family: \"Inter\", sans-serif;\n  padding: 0.5em 1.25em;\n}\n.nb-theme-default   [_nghost-%COMP%]   .created-by[_ngcontent-%COMP%] {\n  flex: 0 1 auto;\n  min-width: 0;\n  color: #344054;\n  font-size: 0.875rem;\n  white-space: nowrap;\n}\n.nb-theme-default   [_nghost-%COMP%]   .created-by[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #1a98d0;\n  font-weight: var(--font-weight-semibold);\n  text-decoration: none;\n}\n.nb-theme-default   [_nghost-%COMP%]   .created-by[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.nb-theme-default   [_nghost-%COMP%]   .footer-pagination[_ngcontent-%COMP%] {\n  flex: 1 1 auto;\n  display: flex;\n  justify-content: center;\n  min-width: 0;\n  overflow-x: auto;\n}\n.nb-theme-default   [_nghost-%COMP%]   .footer-pagination[_ngcontent-%COMP%]     .pagination-container {\n  padding: 0;\n  width: 100%;\n  justify-content: center;\n  grid-gap: 1rem;\n  gap: 1rem;\n}\n.nb-theme-default   [_nghost-%COMP%]   .version[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n}\n.nb-theme-default   [_nghost-%COMP%]   .version[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  display: inline-flex;\n  align-items: center;\n  min-height: 30px;\n  padding: 5px 14px;\n  border-radius: 18px;\n  border: 1.5px solid rgba(153, 197, 230, 0.9);\n  background: rgba(255, 255, 255, 0.72);\n  color: #0e3347;\n  font-family: var(--font-family-primary);\n  font-size: 12px;\n  font-weight: var(--font-weight-medium);\n  text-decoration: none;\n  white-space: nowrap;\n  cursor: pointer;\n  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.95) inset, 0 1px 5px rgba(0, 0, 0, 0.06);\n  transition: all 0.22s ease;\n}\n.nb-theme-default   [_nghost-%COMP%]   .version[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  border-color: rgba(26, 152, 208, 0.5);\n  background: rgba(255, 255, 255, 0.88);\n  color: #1a98d0;\n  backdrop-filter: blur(18px) saturate(180%);\n  -webkit-backdrop-filter: blur(18px) saturate(180%);\n  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.95) inset, 0 0 0 1px rgba(255, 255, 255, 0.4) inset, 0 6px 24px rgba(14, 51, 71, 0.16), 0 2px 8px rgba(0, 0, 0, 0.06);\n  transform: translateY(-2px) scale(1.03);\n}\n.nb-theme-default   [_nghost-%COMP%]   .version[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:active {\n  transform: scale(0.97);\n}\n.nb-theme-default   [_nghost-%COMP%]   .version[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:focus {\n  outline: none;\n}\n@media (max-width: 767.98px) {\n  .nb-theme-default   [_nghost-%COMP%] {\n    flex-wrap: wrap;\n    justify-content: center;\n  }\n  .nb-theme-default   [_nghost-%COMP%]   .created-by[_ngcontent-%COMP%], .nb-theme-default   [_nghost-%COMP%]   .version[_ngcontent-%COMP%] {\n    order: 2;\n  }\n  .nb-theme-default   [_nghost-%COMP%]   .footer-pagination[_ngcontent-%COMP%] {\n    order: 1;\n    flex: 1 1 100%;\n  }\n}"], changeDetection: 0 });


/***/ }),

/***/ 79825:
/*!**************************************************************!*\
  !*** ./src/app/@theme/components/header/header.component.ts ***!
  \**************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "HeaderComponent": function() { return /* binding */ HeaderComponent; }
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! tslib */ 65353);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! rxjs/operators */ 88561);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! rxjs/operators */ 27194);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! rxjs */ 6006);
/* harmony import */ var _core_data_roles__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../@core/data/roles */ 61871);
/* harmony import */ var _core_data_code__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../@core/data/code */ 93605);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../environments/environment */ 24766);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _core_mock_users_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../@core/mock/users.service */ 31174);
/* harmony import */ var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../@core/api/auth.service */ 20586);
/* harmony import */ var _core_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../@core/utils/local-storage.service */ 74216);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @ngx-translate/core */ 81633);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _core_utils_config_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../@core/utils/config.service */ 95698);
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ 72075);
/* harmony import */ var _core_api_web_socket_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../@core/api/web-socket.service */ 60035);
/* harmony import */ var _core_api_notification_service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../@core/api/notification.service */ 1645);
/* harmony import */ var _notification_notification_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../notification/notification.component */ 16335);
/* harmony import */ var _message_message_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../message/message.component */ 34048);
/* harmony import */ var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @ng-select/ng-select */ 21499);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @angular/common */ 16274);






















const _c0 = ["modalSwitchAccount"];
const _c1 = ["accountBlocked"];
function HeaderComponent_ng_template_19_Template(rf, ctx) { if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "nb-card", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "nb-card-body");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "nb-tabset", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "nb-tab", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "div", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "skr-notification", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("onRead", function HeaderComponent_ng_template_19_Template_skr_notification_onRead_5_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r7); const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r6.onRead($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "nb-tab", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "div", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](8, "skr-message");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("notifications", ctx_r1.notifications);
} }
function HeaderComponent_ng_template_21_ng_template_9_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](0, "nb-alert", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](1, "translate");
} if (rf & 2) {
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("closable", false)("textContent", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](1, 2, ctx_r9.switchAccountData.error));
} }
function HeaderComponent_ng_template_21_ng_container_11_ng_container_11_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "td", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "span", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4, " Please select role! ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} }
function HeaderComponent_ng_template_21_ng_container_11_ng_template_12_ng_container_0_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "td", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "span", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4, " No user found! ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} }
function HeaderComponent_ng_template_21_ng_container_11_ng_template_12_ng_template_1_ng_container_0_Template(rf, ctx) { if (rf & 1) {
    const _r20 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "td", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "a", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function HeaderComponent_ng_template_21_ng_container_11_ng_template_12_ng_template_1_ng_container_0_Template_a_click_7_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r20); const user_r18 = restoredCtx.$implicit; const ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](5); return ctx_r19.switchAccount(user_r18); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](8, " Switch ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const user_r18 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](user_r18.username);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](user_r18.name);
} }
function HeaderComponent_ng_template_21_ng_container_11_ng_template_12_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](0, HeaderComponent_ng_template_21_ng_container_11_ng_template_12_ng_template_1_ng_container_0_Template, 9, 2, "ng-container", 44);
} if (rf & 2) {
    const ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngForOf", ctx_r16.switchAccountData.users);
} }
function HeaderComponent_ng_template_21_ng_container_11_ng_template_12_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](0, HeaderComponent_ng_template_21_ng_container_11_ng_template_12_ng_container_0_Template, 5, 0, "ng-container", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, HeaderComponent_ng_template_21_ng_container_11_ng_template_12_ng_template_1_Template, 1, 1, "ng-template", null, 43, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"]);
} if (rf & 2) {
    const _r15 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](2);
    const ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r13.switchAccountData.users.length === 0)("ngIfElse", _r15);
} }
function HeaderComponent_ng_template_21_ng_container_11_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "table", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "thead", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "tr", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5, "Username");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](7, "Full Name");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](9, "Action");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](10, "tbody");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](11, HeaderComponent_ng_template_21_ng_container_11_ng_container_11_Template, 5, 0, "ng-container", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](12, HeaderComponent_ng_template_21_ng_container_11_ng_template_12_Template, 3, 2, "ng-template", null, 40, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](13);
    const ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !ctx_r10.switchAccountData.role_id)("ngIfElse", _r12);
} }
function HeaderComponent_ng_template_21_Template(rf, ctx) { if (rf & 1) {
    const _r22 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "nb-card", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "nb-card-header");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "div", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "ng-select", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("change", function HeaderComponent_ng_template_21_Template_ng_select_change_3_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r22); const ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r21.switchAccountOnChangeRole(); })("ngModelChange", function HeaderComponent_ng_template_21_Template_ng_select_ngModelChange_3_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r22); const ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r23.switchAccountData.role_id = $event; });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "nb-form-field", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "input", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("ngModelChange", function HeaderComponent_ng_template_21_Template_input_ngModelChange_5_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r22); const ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r24.switchAccountData.search = $event; })("keyup.enter", function HeaderComponent_ng_template_21_Template_input_keyup_enter_5_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r22); const ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r25.switchAccountGetUsers(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "button", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function HeaderComponent_ng_template_21_Template_button_click_6_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r22); const ctx_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r26.switchAccountGetUsers(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](7, "nb-icon", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "nb-card-body");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](9, HeaderComponent_ng_template_21_ng_template_9_Template, 2, 4, "ng-template", null, 31, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](11, HeaderComponent_ng_template_21_ng_container_11_Template, 14, 2, "ng-container", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](12, "nb-card-footer");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](13, "div", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](14, "button", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function HeaderComponent_ng_template_21_Template_button_click_14_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r22); const ctx_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r27.dialogClose(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](15, "CANCEL");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](16, "a", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function HeaderComponent_ng_template_21_Template_a_click_16_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r22); const ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); $event.preventDefault(); return ctx_r28.switchAccount(ctx_r28.userReal); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](17, "back to ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](18, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](19);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} if (rf & 2) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](10);
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("nbSpinner", ctx_r3.switchAccountData.loading);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("items", ctx_r3.switchAccountData.roles)("ngModel", ctx_r3.switchAccountData.role_id);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngModel", ctx_r3.switchAccountData.search);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r3.switchAccountData.error === null)("ngIfElse", _r8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](ctx_r3.userReal == null ? null : ctx_r3.userReal.name);
} }
function HeaderComponent_ng_template_23_Template(rf, ctx) { if (rf & 1) {
    const _r31 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "button", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function HeaderComponent_ng_template_23_Template_button_click_2_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r31); const ctx_r30 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](); return ctx_r30.closePopUp(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "span", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4, "\u00D7");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "div", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "div", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "div", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](9, "account is blocked");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](10, "div", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "div", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](12, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](13, "please contact school administration");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
} }
class HeaderComponent {
    constructor(ref, sidebarService, menuService, themeService, userService, breakpointService, authService, localStorageService, translate, router, dialogService, configService, modal, websocketService, notificationService, eRef) {
        this.ref = ref;
        this.sidebarService = sidebarService;
        this.menuService = menuService;
        this.themeService = themeService;
        this.userService = userService;
        this.breakpointService = breakpointService;
        this.authService = authService;
        this.localStorageService = localStorageService;
        this.translate = translate;
        this.router = router;
        this.dialogService = dialogService;
        this.configService = configService;
        this.modal = modal;
        this.websocketService = websocketService;
        this.notificationService = notificationService;
        this.eRef = eRef;
        this.destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_12__.Subject();
        this.tenantName = 'Sokrates';
        this.logoUrl = 'https://files.sokrates.co.id/sokrates.png';
        this.isSuperAdmin = false;
        this.switchAccountData = this.switchAccountDataReset();
        this.userPictureOnly = false;
        this.picture = null;
        // NEW: melacak apakah ada popover / context-menu yang sedang terbuka,
        // dipakai untuk menonaktifkan efek hover-lift pada tombol trigger
        // supaya panel yang sudah kebuka tidak ikut "naik" saat di-hover ulang.
        this.isPopoverOpen = false;
        this.modalRef = null;
        this.langsName = {
            id: 'Indonesia',
            en: 'English',
        };
        this.unreadCount = 0;
        this.userMenu = [
            { key: 'account', icon: 'person-outline' },
            { key: 'logout', icon: 'log-out-outline' },
        ];
        this.status = 'offline';
        const tenantUuid = configService.getConfig('client.uuid');
        const tenantName = configService.getConfig('client.name');
        const logoUrl = configService.getConfig('client.logo');
        if (logoUrl) {
            this.logoUrl = logoUrl;
        }
        if (tenantName) {
            this.tenantName = tenantName;
        }
        this.authService._checkRole(_core_data_roles__WEBPACK_IMPORTED_MODULE_0__.ROLE.superadmin, true).subscribe((res) => {
            this.isSuperAdmin = res;
            if (this.isSuperAdmin) {
                this.userMenu.splice(1, 0, { key: 'switch_account', icon: 'eye-outline' });
                this.translateMenu();
            }
        });
    }
    ngOnInit() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_13__.__awaiter)(this, void 0, void 0, function* () {
            // Local dummy session has no websocket backend — don't flash OFFLINE / retry spam
            const token = this.configService.getConfig('auth.token');
            if (_environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.local && this.authService.isDummyLocalSession(token)) {
                this.status = 'online';
                this.ref.detectChanges();
            }
            else {
                let retryCount = 0;
                const maxRetries = 5;
                const baseDelay = 1000; // 1 second
                const connectWithRetry = () => (0,tslib__WEBPACK_IMPORTED_MODULE_13__.__awaiter)(this, void 0, void 0, function* () {
                    try {
                        yield this.websocketService.connect();
                        retryCount = 0; // Reset retry counter on success
                    }
                    catch (error) {
                        retryCount++;
                        if (retryCount <= maxRetries) {
                            const delay = baseDelay * Math.pow(2, retryCount);
                            console.warn(`WebSocket connection failed, retrying in ${delay}ms...`);
                            yield new Promise((resolve) => setTimeout(resolve, delay));
                            yield connectWithRetry();
                        }
                        else {
                            console.error('Maximum WebSocket connection retries reached');
                            this.status = 'offline';
                            this.ref.detectChanges();
                        }
                    }
                });
                yield connectWithRetry();
                // Mulai interval check setiap 1 detik
                this.statusCheckInterval = setInterval(() => {
                    const wsState = this.websocketService.readyState();
                    if (wsState === 1 && this.status !== 'online') {
                        this.status = 'online';
                        this.ref.detectChanges();
                    }
                    else if (wsState !== 1 && this.status !== 'offline') {
                        this.status = 'offline';
                        this.ref.detectChanges();
                    }
                }, 1000);
                // Tetap pertahankan subscription untuk events
                this.websocketService.openSubject.subscribe((e) => {
                    this.status = 'online';
                    this.ref.detectChanges();
                });
                this.websocketService.closeSubject.subscribe(() => {
                    this.status = 'offline';
                    this.ref.detectChanges();
                });
            }
            this.authService.getLanguage().subscribe((res) => {
                this.lang = res;
                this.translate.use(res);
                this.updateLangs();
            });
            this.updateLangs();
            this.authService.getProducts().subscribe((res) => {
                if (res.length < 1) {
                    this.products = [
                        {
                            url: null,
                            title: 'No Products',
                        },
                    ];
                }
                else {
                    this.products = res.map((p) => {
                        return {
                            url: p.url,
                            title: p.name,
                        };
                    });
                }
            });
            this.authService.getUser(true).subscribe((res) => {
                this.userReal = res;
            });
            this.authService.getUser().subscribe((res) => {
                this.user = res;
                this.imageExists(this.user.photo_url, (exists) => {
                    if (exists) {
                        this.picture = this.user.photo_url;
                        this.ref.detectChanges();
                    }
                });
                this.ref.detectChanges();
            });
            const { xl } = this.breakpointService.getBreakpointsMap();
            this.themeService
                .onMediaQueryChange()
                .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_14__.map)(([, currentBreakpoint]) => currentBreakpoint.width < xl), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_15__.takeUntil)(this.destroy$))
                .subscribe((isLessThanXl) => (this.userPictureOnly = isLessThanXl));
            this.menuSubs$ = this.menuService.onItemClick().subscribe((event) => {
                this.onContextItemSelection(event.tag, event.item);
            });
            // Auto-close submenu yang lagi terbuka saat sidebar di-compact
            this.sidebarService.onToggle()
                .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_15__.takeUntil)(this.destroy$))
                .subscribe(({ tag, compact }) => {
                if (tag === 'menu-sidebar' && compact) {
                    this.menuService.collapseAll('menu-sidebar');
                }
            });
            this.translateMenu();
            this.translate.onLangChange.subscribe((event) => {
                // Live reload
                this.translateMenu();
            });
            this.fetchUnreadCount();
            this.unreadInterval = setInterval(() => {
                this.fetchUnreadCount();
            }, 30000);
        });
    }
    translateMenu() {
        this.userMenu.forEach((menuItem) => {
            this.translateMenuTitle(menuItem);
        });
    }
    translateMenuTitle(menuItem, prefix = 'menu') {
        const key = `${prefix}.user.${menuItem.key}`;
        this.translate.get(key).subscribe((translation) => {
            menuItem.title = translation;
        });
    }
    updateLangs() {
        this.langs = this.translate.langs.map((lang) => {
            return {
                lang: lang,
                title: this.langsName[lang],
                icon: lang === this.lang ? 'checkmark-outline' : null,
            };
        });
    }
    onContextItemSelection(tag, item) {
        // Item context-menu dipilih -> anggap popover/menu sudah selesai dipakai
        this.isPopoverOpen = false;
        if (tag === 'product') {
            if (item.url) {
                window.open(item.url, '_blank');
            }
        }
        if (tag === 'lang') {
            this.switchLang(item.lang);
            return;
        }
        if (item.key === 'account') {
            this.router.navigate(['/pages/setting/account']);
            return;
        }
        if (item.key === 'logout') {
            this.authService.logout();
            return;
        }
        if (item.key === 'switch_account') {
            if (!this.isSuperAdmin) {
                return;
            }
            this.switchAccountData = this.switchAccountDataReset();
            this.switchAccountGetRoles();
            this.dialogRef = this.dialogService.open(this.modalSwitchAccount, {
                hasScroll: true,
                closeOnBackdropClick: false,
            });
            return;
        }
    }
    // Dipanggil saat user klik trigger (bell / globe / user).
    // Menandai popover/context-menu sebagai "terbuka" sehingga hover-lift
    // pada tombol trigger dinonaktifkan (lihat .popover-open di SCSS).
    onPopoverTriggerClick() {
        this.isPopoverOpen = true;
    }
    // Tutup state saat klik terjadi di luar trigger & di luar panel
    // popover/context-menu yang sedang terbuka.
    onDocumentClick(event) {
        const target = event.target;
        const clickedTrigger = target.closest('.control-item, .user-action');
        const clickedPanel = target.closest('.notif-popover-card, nb-menu.context-menu, .cdk-overlay-container, nb-popover');
        if (!clickedTrigger && !clickedPanel && this.isPopoverOpen) {
            this.isPopoverOpen = false;
            this.ref.detectChanges();
        }
    }
    fetchUnreadCount() {
        this.notificationService.getList(4).subscribe((res) => {
            if (res.status) {
                const data = res.data || [];
                this.unreadCount = data.filter((n) => !n.is_read).length;
                this.ref.detectChanges();
            }
        });
    }
    ngOnDestroy() {
        // Clear interval dan batalkan semua pending operations
        if (this.unreadInterval) {
            clearInterval(this.unreadInterval);
        }
        if (this.statusCheckInterval) {
            clearInterval(this.statusCheckInterval);
        }
        this.destroy$.next();
        this.destroy$.complete();
        this.menuSubs$.unsubscribe();
        if (this.userStatusSubscription) {
            this.userStatusSubscription.unsubscribe();
        }
    }
    dialogClose() {
        this.dialogRef.close();
    }
    changeTheme(themeName) {
        this.themeService.changeTheme(themeName);
    }
    toggleSidebar() {
        this.sidebarService.toggle(true, 'menu-sidebar');
        return false;
    }
    navigateHome() {
        this.menuService.navigateHome();
        return false;
    }
    imageExists(url, callback) {
        const img = new Image();
        img.onload = function () {
            callback(true);
        };
        img.onerror = function () {
            callback(false);
        };
        img.src = url;
    }
    switchLang(lang) {
        this.lang = lang;
        this.authService
            .userLanguageSetting({
            setting_key: 'lang',
            setting_value: lang,
        })
            .subscribe((res) => {
            if (res.status) {
                this.translate.use(lang);
                this.authService.setLanguage(lang);
                // this.translate.setDefaultLang(lang);
                window.location.reload();
                this.ref.detectChanges();
            }
            this.ref.detectChanges();
        }, (err) => {
            this.ref.detectChanges();
        });
    }
    switchAccount(user) {
        this.switchAccountData.loading = true;
        this.ref.detectChanges();
        this.authService
            .switchAccount({
            user_id: user.user_id,
        })
            .subscribe((res) => {
            if (res.status) {
                if (res.data.user.blocked === true) {
                    this.accountBlockedPopUp();
                }
                else {
                    this.authService.loginSelect(res.data, false).subscribe(() => {
                        window.location.reload();
                    });
                }
            }
            else {
                this.switchAccountData.error = res.message;
                this.switchAccountData.loading = false;
                this.ref.detectChanges();
            }
        }, (err) => {
            this.switchAccountData.error = _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error;
            this.switchAccountData.loading = false;
            this.ref.detectChanges();
        });
    }
    switchAccountDataReset() {
        return {
            error: null,
            loading: false,
            roles: [],
            role_id: null,
            search: null,
            users: [],
        };
    }
    switchAccountGetRoles() {
        this.switchAccountData.error = null;
        this.switchAccountData.loading = true;
        this.authService
            .getRoles({
            size: 100,
            offset: 0,
        }, true)
            .subscribe((res) => {
            if (res.status) {
                this.switchAccountData.roles = res.data;
            }
            else {
                this.switchAccountData.error = res.message;
            }
            this.switchAccountData.loading = false;
            this.ref.detectChanges();
        }, (err) => {
            this.switchAccountData.error = _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error;
            this.switchAccountData.loading = false;
            this.ref.detectChanges();
        });
    }
    switchAccountGetUsers() {
        this.switchAccountData.error = null;
        this.switchAccountData.loading = true;
        this.authService
            .getUsers({
            size: 10,
            offset: 0,
            search: this.switchAccountData.search,
            role_id: this.switchAccountData.role_id,
        }, true)
            .subscribe((res) => {
            if (res.status) {
                this.switchAccountData.users = res.data;
            }
            else {
                this.switchAccountData.error = res.message;
            }
            this.switchAccountData.loading = false;
            this.ref.detectChanges();
        }, (err) => {
            this.switchAccountData.error = _core_data_code__WEBPACK_IMPORTED_MODULE_1__.code.error.internal_server_error;
            this.switchAccountData.loading = false;
            this.ref.detectChanges();
        });
    }
    switchAccountOnChangeRole() {
        this.switchAccountGetUsers();
    }
    accountBlockedPopUp() {
        this.modalRef = this.modal.open(this.modalPreview, {
            size: 'lg',
            backdrop: 'static',
            keyboard: false,
            centered: true,
        });
    }
    closePopUp() {
        this.modal.dismissAll();
    }
}
HeaderComponent.ɵfac = function HeaderComponent_Factory(t) { return new (t || HeaderComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_11__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbSidebarService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbMenuService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbThemeService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_mock_users_service__WEBPACK_IMPORTED_MODULE_3__.UserService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbMediaBreakpointsService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_4__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_5__.LocalStorageService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_17__.TranslateService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_18__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbDialogService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_utils_config_service__WEBPACK_IMPORTED_MODULE_6__.ConfigService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_19__.NgbModal), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_api_web_socket_service__WEBPACK_IMPORTED_MODULE_7__.WebSocketService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_core_api_notification_service__WEBPACK_IMPORTED_MODULE_8__.NotificationService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_11__.ElementRef)); };
HeaderComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineComponent"]({ type: HeaderComponent, selectors: [["skr-header"]], viewQuery: function HeaderComponent_Query(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵviewQuery"](_c0, 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵviewQuery"](_c1, 5);
    } if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵloadQuery"]()) && (ctx.modalSwitchAccount = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵloadQuery"]()) && (ctx.modalPreview = _t.first);
    } }, hostBindings: function HeaderComponent_HostBindings(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function HeaderComponent_click_HostBindingHandler($event) { return ctx.onDocumentClick($event); }, false, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresolveDocument"]);
    } }, decls: 25, vars: 27, consts: [[1, "header-container"], [1, "logo-container"], ["href", "#", 1, "sidebar-toggle", 3, "click"], ["icon", "menu-2-outline", "status", "primary"], ["href", "#", 1, "logo", 3, "click"], ["alt", "Sokrates", 3, "src"], [1, "header-container", "header-right"], [1, "status-indicator-wrapper"], [1, "status-dot"], [1, "status-text"], ["size", "small"], ["icon", "bell-outline", "badgeStatus", "danger", "badgePosition", "top end", 1, "control-item", "me-2", 3, "nbPopover", "badgeText", "click"], ["icon", "globe-outline", "nbContextMenuTag", "lang", "badgePosition", "bottom end", "badgeStatus", "primary", 1, "control-item", "me-2", 3, "badgeText", "nbContextMenu", "click"], [1, "user-action", 3, "click"], [3, "nbContextMenu", "onlyPicture", "picture", "name"], ["notificationTemplate", ""], ["modalSwitchAccount", ""], ["accountBlocked", ""], [1, "notif-popover-card"], ["fullWidth", ""], ["tabTitle", "Notifications"], [1, "notif-tab-content"], [3, "notifications", "onRead"], ["tabTitle", "Messages"], ["size", "large", "nbSpinnerSize", "large", "nbSpinnerStatus", "primary", 2, "width", "36.5625rem", 3, "nbSpinner"], [1, "d-flex", "justify-content-between"], ["bindLabel", "role_name", "bindValue", "role_id", "placeholder", "Select Role", 1, "mr-3", 2, "flex", "2", 3, "items", "ngModel", "change", "ngModelChange"], [2, "flex", "3"], ["nbInput", "", "placeholder", "Search by username / fullname...", "type", "text", "status", "basic", "autofocus", "", 3, "ngModel", "ngModelChange", "keyup.enter"], ["nbSuffix", "", "nbButton", "", "ghost", "", 3, "click"], ["icon", "search-outline", "pack", "eva"], ["switchAccountError", ""], [4, "ngIf", "ngIfElse"], [1, "d-flex", "justify-content-between", "align-items-center"], ["nbButton", "", "status", "warning", "size", "small", 3, "click"], ["href", "#", 3, "click"], ["status", "danger", 3, "closable", "textContent"], [1, "table", "table-bordered"], [1, "thead-dark"], [1, "text-center"], ["switchAccountSelectedRole", ""], ["colspan", "3", 1, "text-center"], [1, "text-warning"], ["switchAccountShowUsers", ""], [4, "ngFor", "ngForOf"], [1, "link", "text-success", "cursor-pointer", "font-weight-bold", 3, "click"], [1, "modal-content"], [1, "modal-header"], ["aria-label", "Close", "type", "button", 1, "close", 3, "click"], ["aria-hidden", "true"], [1, "modal-body"], [1, "row", 2, "text-align", "center"], [1, "col"]], template: function HeaderComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "a", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function HeaderComponent_Template_a_click_2_listener() { return ctx.toggleSidebar(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](3, "nb-icon", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "a", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function HeaderComponent_Template_a_click_4_listener() { return ctx.navigateHome(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](5, "img", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "span");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "div", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "div", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](10, "span", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "span", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](12);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](13, "uppercase");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](14, "nb-actions", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](15, "nb-action", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function HeaderComponent_Template_nb_action_click_15_listener() { return ctx.onPopoverTriggerClick(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](16, "nb-action", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function HeaderComponent_Template_nb_action_click_16_listener() { return ctx.onPopoverTriggerClick(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](17, "nb-action", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function HeaderComponent_Template_nb_action_click_17_listener() { return ctx.onPopoverTriggerClick(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](18, "nb-user", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](19, HeaderComponent_ng_template_19_Template, 9, 1, "ng-template", null, 15, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](21, HeaderComponent_ng_template_21_Template, 20, 7, "ng-template", null, 16, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](23, HeaderComponent_ng_template_23_Template, 14, 0, "ng-template", null, 17, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"]);
    } if (rf & 2) {
        const _r0 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](20);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("src", ctx.logoUrl, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵsanitizeUrl"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](ctx.tenantName);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵclassProp"]("popover-open", ctx.isPopoverOpen);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵclassProp"]("status-online", ctx.status === "online")("status-offline", ctx.status === "offline")("status-away", ctx.status === "away");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵclassProp"]("status-online", ctx.status === "online")("status-offline", ctx.status === "offline")("status-away", ctx.status === "away");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](13, 25, ctx.status));
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("nbPopover", _r0)("badgeText", ctx.unreadCount > 0 ? ctx.unreadCount > 99 ? "99+" : ctx.unreadCount.toString() : "");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("badgeText", ctx.lang)("nbContextMenu", ctx.langs);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("nbContextMenu", ctx.userMenu)("onlyPicture", ctx.userPictureOnly)("picture", ctx.picture)("name", ctx.user == null ? null : ctx.user.name);
    } }, directives: [_nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbIconComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbActionsComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbActionComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbPopoverDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbContextMenuDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbUserComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbCardComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbCardBodyComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbTabsetComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbTabComponent, _notification_notification_component__WEBPACK_IMPORTED_MODULE_9__.NotificationComponent, _message_message_component__WEBPACK_IMPORTED_MODULE_10__.MessageComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbSpinnerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbCardHeaderComponent, _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_20__.NgSelectComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_21__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_21__.NgModel, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbFormFieldComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbInputDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_21__.DefaultValueAccessor, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbButtonComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbSuffixDirective, _angular_common__WEBPACK_IMPORTED_MODULE_22__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbCardFooterComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_16__.NbAlertComponent, _angular_common__WEBPACK_IMPORTED_MODULE_22__.NgForOf], pipes: [_angular_common__WEBPACK_IMPORTED_MODULE_22__.UpperCasePipe, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_17__.TranslatePipe], styles: ["@charset \"UTF-8\";\n@import url(\"https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap\");\n@import url(\"https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap\");\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n.nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%] {\n  margin: 0;\n  border-radius: 0.75rem;\n  overflow: visible;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  border-radius: 0.75rem;\n  transition: background-color 0.18s ease;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover, .nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .menu-item.active[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  transform: none;\n}\nbody[_ngcontent-%COMP%], nb-layout[_ngcontent-%COMP%], .menu-sidebar[_ngcontent-%COMP%], .nb-theme-default[_ngcontent-%COMP%] {\n  font-family: \"Inter\", sans-serif !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-layout[_ngcontent-%COMP%] {\n  padding-top: 0 !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-layout-header[_ngcontent-%COMP%], .nb-theme-default[_ngcontent-%COMP%]   nb-layout-header.fixed[_ngcontent-%COMP%] {\n  top: 0 !important;\n  backdrop-filter: blur(10px) saturate(140%) !important;\n  -webkit-backdrop-filter: blur(10px) saturate(140%) !important;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.9) !important;\n  overflow: visible !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-layout-header[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%] {\n  padding-top: 0 !important;\n  padding-bottom: 0 !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%], .nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .main-container[_ngcontent-%COMP%], .nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .main-container.main-container-fixed[_ngcontent-%COMP%] {\n  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   nb-menu[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   .menu-title[_ngcontent-%COMP%], .nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   nb-menu[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  transition: opacity 0.2s ease !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-layout-footer[_ngcontent-%COMP%] {\n  height: 3rem !important;\n  display: flex !important;\n  align-items: center !important;\n  backdrop-filter: blur(10px) saturate(140%) !important;\n  -webkit-backdrop-filter: blur(10px) saturate(140%) !important;\n  border-top: 1px solid rgba(255, 255, 255, 0.9) !important;\n  background: #ffffff !important;\n  box-shadow: 0 -2px 12px rgba(14, 51, 71, 0.06) !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   .glass-pill-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  box-sizing: border-box;\n  min-height: 30px;\n  padding: 5px 14px;\n  border-radius: 18px;\n  border: 1.5px solid rgba(153, 197, 230, 0.9);\n  background: rgba(255, 255, 255, 0.72);\n  color: #0e3347;\n  font-family: var(--font-family-primary);\n  font-size: 12px;\n  font-weight: var(--font-weight-medium);\n  text-decoration: none;\n  white-space: nowrap;\n  cursor: pointer;\n  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.95) inset, 0 1px 5px rgba(0, 0, 0, 0.06);\n  transition: all 0.22s ease;\n}\n.nb-theme-default[_ngcontent-%COMP%]   .glass-pill-btn[_ngcontent-%COMP%]:hover {\n  border-color: rgba(26, 152, 208, 0.5);\n  background: rgba(255, 255, 255, 0.88);\n  color: #1a98d0;\n  backdrop-filter: blur(18px) saturate(180%);\n  -webkit-backdrop-filter: blur(18px) saturate(180%);\n  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.95) inset, 0 0 0 1px rgba(255, 255, 255, 0.4) inset, 0 6px 24px rgba(14, 51, 71, 0.16), 0 2px 8px rgba(0, 0, 0, 0.06);\n  transform: translateY(-2px) scale(1.03);\n}\n.nb-theme-default[_ngcontent-%COMP%]   .glass-pill-btn[_ngcontent-%COMP%]:active {\n  transform: scale(0.97);\n}\n.nb-theme-default[_ngcontent-%COMP%]   .glass-pill-btn[_ngcontent-%COMP%]:focus {\n  outline: none;\n}\n[_nghost-%COMP%] {\n  --spring: cubic-bezier(0.34, 1.56, 0.64, 1);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);\n  --blue-mid: #1a98d0;\n  --blue-deep: #0e3347;\n  --blue-dark: #0e3347;\n}\n  nb-layout-header,   nb-layout-header.fixed {\n  \n  z-index: 1050 !important;\n  width: 100% !important;\n  margin: 0 !important;\n  top: 0 !important;\n  left: 0 !important;\n  right: 0 !important;\n  background: rgba(240, 249, 255, 0.92) !important;\n  backdrop-filter: blur(10px) saturate(140%) !important;\n  -webkit-backdrop-filter: blur(10px) saturate(140%) !important;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.75) !important;\n  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.7) inset, 0 2px 12px rgba(14, 51, 71, 0.06) !important;\n}\n  nb-sidebar {\n  z-index: 5 !important;\n}\n\n.nb-theme-default   [_nghost-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  width: 100%;\n  font-family: var(font-family);\n}\n.nb-theme-default   [_nghost-%COMP%]   nb-action[_ngcontent-%COMP%] {\n  height: auto;\n  display: flex;\n  align-content: center;\n  overflow: visible;\n}\n.nb-theme-default   [_nghost-%COMP%]   nb-actions[_ngcontent-%COMP%] {\n  overflow: visible !important;\n}\n.nb-theme-default   [_nghost-%COMP%]   .header-container[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  width: auto;\n  height: 4.5rem;\n  box-sizing: border-box;\n  margin: 0 !important;\n  background: transparent !important;\n  border-bottom: none !important;\n  box-shadow: none !important;\n}\n.nb-theme-default   [_nghost-%COMP%]   .header-container.header-right[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  grid-gap: 0.5rem;\n  gap: 0.5rem;\n  flex-wrap: nowrap;\n  overflow: visible;\n  min-width: 0;\n}\n[dir=ltr]   .nb-theme-default   [_nghost-%COMP%]   .header-container.header-right[_ngcontent-%COMP%] {\n  padding-right: 1.25rem;\n}\n[dir=rtl]   .nb-theme-default   [_nghost-%COMP%]   .header-container.header-right[_ngcontent-%COMP%] {\n  padding-left: 1.25rem;\n}\n.nb-theme-default   [_nghost-%COMP%]   .header-container.header-right[_ngcontent-%COMP%]   nb-actions[_ngcontent-%COMP%], .nb-theme-default   [_nghost-%COMP%]   .header-container.header-right[_ngcontent-%COMP%]   nb-action[_ngcontent-%COMP%], .nb-theme-default   [_nghost-%COMP%]   .header-container.header-right[_ngcontent-%COMP%]   nb-user[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n}\n.nb-theme-default   [_nghost-%COMP%]   .header-container[_ngcontent-%COMP%]   .logo-container[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  width: calc(19.5rem - 0 1.25rem);\n}\n.nb-theme-default   [_nghost-%COMP%]   .header-container[_ngcontent-%COMP%]   .logo-container[_ngcontent-%COMP%]   .sidebar-toggle[_ngcontent-%COMP%] {\n  display: flex !important;\n  align-items: center;\n  justify-content: center;\n  width: 2.5rem !important;\n  height: 2.5rem !important;\n  aspect-ratio: 1/1;\n  box-sizing: border-box !important;\n  flex-shrink: 0;\n  text-decoration: none;\n  color: var(--blue-mid);\n  border-radius: 8px !important;\n  border: 1px solid transparent !important;\n  background: transparent !important;\n  overflow: hidden;\n  transition: background 0.18s ease, border-color 0.18s ease;\n}\n[dir=ltr]   .nb-theme-default   [_nghost-%COMP%]   .header-container[_ngcontent-%COMP%]   .logo-container[_ngcontent-%COMP%]   .sidebar-toggle[_ngcontent-%COMP%] {\n  margin-right: 0.5rem;\n}\n[dir=rtl]   .nb-theme-default   [_nghost-%COMP%]   .header-container[_ngcontent-%COMP%]   .logo-container[_ngcontent-%COMP%]   .sidebar-toggle[_ngcontent-%COMP%] {\n  margin-left: 0.5rem;\n}\n.nb-theme-default   [_nghost-%COMP%]   .header-container[_ngcontent-%COMP%]   .logo-container[_ngcontent-%COMP%]   .sidebar-toggle[_ngcontent-%COMP%]:hover {\n  background: rgba(26, 152, 208, 0.12) !important;\n  border-color: rgba(26, 152, 208, 0.22) !important;\n}\n.nb-theme-default   [_nghost-%COMP%]   .header-container[_ngcontent-%COMP%]   .logo-container[_ngcontent-%COMP%]   .sidebar-toggle[_ngcontent-%COMP%]:active {\n  background: rgba(26, 152, 208, 0.18) !important;\n}\n.nb-theme-default   [_nghost-%COMP%]   .header-container[_ngcontent-%COMP%]   .logo-container[_ngcontent-%COMP%]   .sidebar-toggle[_ngcontent-%COMP%]   nb-icon[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  line-height: 1;\n  display: block;\n  border-radius: 0 !important;\n}\n.nb-theme-default   [_nghost-%COMP%]   .header-container[_ngcontent-%COMP%]   .logo-container[_ngcontent-%COMP%]   .logo[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding: 0 1.25rem;\n  font-size: 1.75rem;\n  border-left: none;\n  white-space: nowrap;\n  text-decoration: none;\n}\n.nb-theme-default   [_nghost-%COMP%]   .header-container[_ngcontent-%COMP%]   .logo-container[_ngcontent-%COMP%]   .logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  max-height: 2.5rem;\n  border-radius: 10px;\n  padding: 3px;\n  background: #fff;\n  box-shadow: 0 1px 5px rgba(0, 0, 0, 0.1);\n  transition: transform 0.3s var(--spring), box-shadow 0.2s ease;\n}\n.nb-theme-default   [_nghost-%COMP%]   .header-container[_ngcontent-%COMP%]   .logo-container[_ngcontent-%COMP%]   .logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]:hover {\n  transform: scale(1.08) rotate(-2deg);\n  box-shadow: 0 3px 12px rgba(14, 51, 71, 0.18);\n}\n.nb-theme-default   [_nghost-%COMP%]   .header-container[_ngcontent-%COMP%]   .logo-container[_ngcontent-%COMP%]   .logo[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  margin-left: 1rem;\n  font-weight: var(--font-weight-semibold);\n  letter-spacing: -0.01em;\n  color: var(--blue-dark);\n}\n.nb-theme-default   [_nghost-%COMP%]   .control-item[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  display: inline-flex;\n  align-items: center;\n  min-height: 36px;\n  padding: 6px 10px;\n  border-radius: 18px;\n  border: 1.5px solid rgba(153, 197, 230, 0.9);\n  background: rgba(255, 255, 255, 0.72);\n  color: #0e3347;\n  font-family: var(--font-family-primary);\n  font-size: 12px;\n  font-weight: var(--font-weight-medium);\n  text-decoration: none;\n  white-space: nowrap;\n  cursor: pointer;\n  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.95) inset, 0 1px 5px rgba(0, 0, 0, 0.06);\n  transition: all 0.22s ease;\n  justify-content: center;\n  grid-gap: 5px;\n  gap: 5px;\n  min-width: 36px;\n  margin: 0 0.5rem 0 0;\n}\n.nb-theme-default   [_nghost-%COMP%]   .control-item[_ngcontent-%COMP%]:hover {\n  border-color: rgba(26, 152, 208, 0.5);\n  background: rgba(255, 255, 255, 0.88);\n  color: #1a98d0;\n  backdrop-filter: blur(18px) saturate(180%);\n  -webkit-backdrop-filter: blur(18px) saturate(180%);\n  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.95) inset, 0 0 0 1px rgba(255, 255, 255, 0.4) inset, 0 6px 24px rgba(14, 51, 71, 0.16), 0 2px 8px rgba(0, 0, 0, 0.06);\n  transform: translateY(-2px) scale(1.03);\n}\n.nb-theme-default   [_nghost-%COMP%]   .control-item[_ngcontent-%COMP%]:active {\n  transform: scale(0.97);\n}\n.nb-theme-default   [_nghost-%COMP%]   .control-item[_ngcontent-%COMP%]:focus {\n  outline: none;\n}\n.nb-theme-default   [_nghost-%COMP%]   .control-item[_ngcontent-%COMP%]   nb-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: var(--blue-deep);\n}\n.nb-theme-default   [_nghost-%COMP%]     .control-item nb-icon[badgetext]::after, .nb-theme-default   [_nghost-%COMP%]     .control-item .nb-badge {\n  border: 1.5px solid #fff !important;\n}\n.nb-theme-default   [_nghost-%COMP%]   .user-action[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  grid-gap: 8px;\n  gap: 8px;\n  padding: 4px 10px 4px 4px;\n  border-radius: 40px;\n  border: 1px solid rgba(203, 228, 245, 0.85);\n  background: rgba(255, 255, 255, 0.72);\n  cursor: pointer;\n  transition: all 0.22s ease;\n  color: var(--blue-dark);\n  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.95) inset, 0 1px 5px rgba(0, 0, 0, 0.06);\n}\n.nb-theme-default   [_nghost-%COMP%]   .user-action[_ngcontent-%COMP%]:hover {\n  border-color: rgba(26, 152, 208, 0.45);\n  background: rgba(255, 255, 255, 0.9);\n  box-shadow: 0 4px 18px rgba(14, 51, 71, 0.14), 0 1px 0 rgba(255, 255, 255, 0.95) inset;\n  transform: translateY(-1px);\n}\n.nb-theme-default   [_nghost-%COMP%]   .user-action[_ngcontent-%COMP%]:active {\n  transform: scale(0.97);\n}\n.nb-theme-default   [_nghost-%COMP%]   .user-action[_ngcontent-%COMP%]:focus {\n  outline: none;\n}\n.nb-theme-default   [_nghost-%COMP%]   nb-user[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.nb-theme-default   [_nghost-%COMP%]     nb-user .user-container {\n  flex-direction: row-reverse;\n  align-items: center;\n  text-align: right;\n}\n.nb-theme-default   [_nghost-%COMP%]     nb-user .user-name {\n  margin-right: 8px;\n  font-family: var(--font-family);\n  font-size: var(--font-size-sm);\n  font-weight: var(--font-weight-medium);\n  color: var(--blue-dark);\n}\n.nb-theme-default   [_nghost-%COMP%]     nb-user .user-title {\n  margin-right: 8px;\n}\n.nb-theme-default   [_nghost-%COMP%]     nb-user .user-picture, .nb-theme-default   [_nghost-%COMP%]     nb-user img {\n  border-radius: 50% !important;\n  border: 2px solid rgba(255, 255, 255, 0.85);\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);\n  object-fit: cover;\n}\n.nb-theme-default   [_nghost-%COMP%]     nb-search button {\n  padding: 0 !important;\n}\n.nb-theme-default   [_nghost-%COMP%]     a.icon-container {\n  position: static !important;\n}\n[dir=ltr]   .nb-theme-default   [_nghost-%COMP%]   .direction-switcher[_ngcontent-%COMP%] {\n  margin-left: 2rem;\n}\n[dir=rtl]   .nb-theme-default   [_nghost-%COMP%]   .direction-switcher[_ngcontent-%COMP%] {\n  margin-right: 2rem;\n}\n@media (max-width: 767.98px) {\n  .nb-theme-default   [_nghost-%COMP%]   .control-item[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .nb-theme-default   [_nghost-%COMP%]   .status-text[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .nb-theme-default   [_nghost-%COMP%]   .user-action[_ngcontent-%COMP%] {\n    border: none;\n    padding: 0;\n  }\n  .nb-theme-default   [_nghost-%COMP%]   #tenantName[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .nb-theme-default   .header-right[_nghost-%COMP%]   b[_ngcontent-%COMP%] {\n    grid-gap: 0.25rem;\n    gap: 0.25rem;\n  }\n  [dir=ltr]   .nb-theme-default   .header-right[_nghost-%COMP%]   b[_ngcontent-%COMP%] {\n    padding-right: 0;\n  }\n  [dir=rtl]   .nb-theme-default   .header-right[_nghost-%COMP%]   b[_ngcontent-%COMP%] {\n    padding-left: 0;\n  }\n  .nb-theme-default   [_nghost-%COMP%]   .user-action[_ngcontent-%COMP%] {\n    background: transparent !important;\n    padding: 0 !important;\n    box-shadow: none !important;\n  }\n  .nb-theme-default   [_nghost-%COMP%]     nb-user {\n    background: transparent !important;\n    padding: 0 !important;\n    border-radius: 50% !important;\n    width: 2rem !important;\n    height: 2rem !important;\n  }\n  .nb-theme-default   [_nghost-%COMP%]     nb-user .user-container {\n    position: relative !important;\n    width: 2rem !important;\n    height: 2rem !important;\n    min-width: 2rem !important;\n    padding: 0 !important;\n    background: transparent !important;\n  }\n  .nb-theme-default   [_nghost-%COMP%]     nb-user .user-picture, .nb-theme-default   [_nghost-%COMP%]     nb-user img {\n    position: absolute !important;\n    top: 0 !important;\n    left: 0 !important;\n    width: 100% !important;\n    height: 100% !important;\n    min-width: 100% !important;\n    border-radius: 50% !important;\n    object-fit: cover !important;\n    z-index: 1;\n  }\n}\n@media (max-width: 575.98px) {\n  .nb-theme-default   [_nghost-%COMP%]   nb-select[_ngcontent-%COMP%], .nb-theme-default   [_nghost-%COMP%]   .direction-switcher[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.status-indicator-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  grid-gap: 0.45rem;\n  gap: 0.45rem;\n  padding: 5px 12px;\n}\n[dir=ltr][_ngcontent-%COMP%]   .status-indicator-wrapper[_ngcontent-%COMP%] {\n  margin-right: 1rem !important;\n}\n[dir=rtl][_ngcontent-%COMP%]   .status-indicator-wrapper[_ngcontent-%COMP%] {\n  margin-left: 1rem !important;\n}\n.status-dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  transition: background 0.2s ease, box-shadow 0.2s ease;\n}\n.status-dot.status-online[_ngcontent-%COMP%] {\n  background: var(--success-color);\n  box-shadow: 0 0 0 3px rgba(18, 183, 106, 0.2), 0 0 6px rgba(18, 183, 106, 0.55);\n}\n.status-dot.status-offline[_ngcontent-%COMP%] {\n  background: var(--danger-color);\n  box-shadow: 0 0 0 3px rgba(240, 68, 56, 0.18);\n}\n.status-dot.status-away[_ngcontent-%COMP%] {\n  background: var(--warning-color);\n  box-shadow: 0 0 0 3px rgba(247, 144, 9, 0.18);\n}\n.status-text[_ngcontent-%COMP%] {\n  font-family: var(--font-family-primary);\n  font-size: 0.7rem;\n  font-weight: var(--font-weight-bold);\n  letter-spacing: 0.5px;\n  white-space: nowrap;\n  transition: color 0.2s ease;\n}\n.status-text.status-online[_ngcontent-%COMP%] {\n  color: var(--success-color);\n}\n.status-text.status-offline[_ngcontent-%COMP%] {\n  color: var(--danger-color);\n}\n.status-text.status-away[_ngcontent-%COMP%] {\n  color: var(--warning-color);\n}\n.header-right.popover-open[_ngcontent-%COMP%]   .control-item[_ngcontent-%COMP%]:hover, .header-right.popover-open[_ngcontent-%COMP%]   .user-action[_ngcontent-%COMP%]:hover {\n  transform: none !important;\n  background: rgba(255, 255, 255, 0.72) !important;\n  border-color: rgba(153, 197, 230, 0.9) !important;\n  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.95) inset, 0 1px 5px rgba(0, 0, 0, 0.06) !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n}\n  .notif-popover-card {\n  width: 22rem !important;\n  max-width: calc(100vw - 2rem) !important;\n  max-height: calc(100vh - 6rem) !important;\n  overflow: hidden !important;\n  background: rgba(245, 251, 255, 0.92) !important;\n  backdrop-filter: blur(24px) saturate(160%) !important;\n  -webkit-backdrop-filter: blur(24px) saturate(160%) !important;\n  border: 1px solid rgba(255, 255, 255, 0.88) !important;\n  box-shadow: 0 8px 36px rgba(14, 51, 71, 0.16) !important;\n}\n  .notif-popover-card nb-card-body {\n  background: transparent !important;\n  padding: 0 !important;\n}\n  .notif-popover-card nb-tabset,   .notif-popover-card .tabset,   .notif-popover-card nb-tab,   .notif-popover-card .tab-content,   .notif-popover-card .tab {\n  background: transparent !important;\n}\n  .notif-tab-content {\n  height: 20rem;\n  max-height: calc(100vh - 10rem);\n  overflow-y: auto;\n  padding: 0.75rem 1rem;\n  background: transparent !important;\n}\n  nb-popover.nb-overlay-bottom:has(.notif-popover-card),   nb-popover.nb-overlay-top:has(.notif-popover-card) {\n  background: transparent !important;\n  border: none !important;\n  border-radius: 0 !important;\n  box-shadow: none !important;\n  padding: 0 !important;\n}\n  .notif-popover-card nb-tabset .tabset {\n  background: transparent !important;\n  padding: 0 0.5rem !important;\n}\n  .notif-popover-card nb-tabset .tabset .tab {\n  transition: background 0.18s ease, transform 0.2s var(--spring);\n  border-radius: 10px 10px 0 0;\n}\n  .notif-popover-card nb-tabset .tabset .tab .tab-link {\n  font-family: var(--font-family-primary);\n  font-weight: var(--font-weight-medium);\n  font-size: var(--font-size-sm);\n  color: var(--blue-dark);\n  transition: color 0.2s ease;\n}\n  .notif-popover-card nb-tabset .tabset .tab:hover {\n  background: rgba(26, 152, 208, 0.1) !important;\n}\n  .notif-popover-card nb-tabset .tabset .tab:hover .tab-link {\n  color: var(--blue-mid) !important;\n}\n  .notif-popover-card nb-tabset .tabset .tab.active .tab-link {\n  color: var(--blue-deep) !important;\n  font-weight: var(--font-weight-semibold);\n}\n  .notif-popover-card nb-tabset .tabset .tab.active::after {\n  background: var(--blue-mid) !important;\n}\n  nb-menu.context-menu .menu-item {\n  border-radius: 12px !important;\n  margin: 2px 6px !important;\n  overflow: hidden;\n  transition: background 0.18s ease, transform 0.2s var(--spring) !important;\n}\n  nb-menu.context-menu .menu-item a {\n  color: var(--gray-800) !important;\n  font-family: var(--font-family-primary);\n  font-weight: var(--font-weight-medium);\n  transition: color 0.2s ease;\n}\n  nb-menu.context-menu .menu-item a nb-icon {\n  color: var(--blue-deep) !important;\n  transition: color 0.2s ease, transform 0.25s var(--spring);\n}\n  nb-menu.context-menu .menu-item:hover {\n  background: rgba(26, 152, 208, 0.1) !important;\n  transform: translateX(3px);\n}\n  nb-menu.context-menu .menu-item:hover a {\n  color: var(--blue-mid) !important;\n}\n  nb-menu.context-menu .menu-item:hover nb-icon {\n  color: var(--blue-mid) !important;\n  transform: scale(1.1);\n}\n  nb-menu.context-menu .menu-item:active {\n  transform: translateX(3px) scale(0.97);\n}\n  nb-menu.context-menu {\n  position: relative;\n  overflow: visible !important;\n  margin-top: 10px;\n}\n  nb-menu.context-menu .menu-item a {\n  display: flex !important;\n  align-items: center !important;\n  grid-gap: 10px;\n  gap: 10px;\n  padding: 9px 16px !important;\n  color: var(--gray-800) !important;\n  font-family: var(--font-family-primary);\n  font-weight: var(--font-weight-medium);\n}\n  nb-menu.context-menu .menu-item a nb-icon:first-child,   nb-menu.context-menu .menu-item a .checkmark-icon {\n  width: 16px;\n  min-width: 16px;\n  flex-shrink: 0;\n  display: inline-flex;\n  justify-content: center;\n  color: var(--blue-deep) !important;\n}\n  nb-menu.context-menu .menu-item a:hover {\n  color: var(--blue-mid) !important;\n  background: rgba(26, 152, 208, 0.08) !important;\n}\n  nb-menu.context-menu .menu-item a:hover nb-icon {\n  color: var(--blue-mid) !important;\n}\n  nb-menu.context-menu .menu-item a:not(:has(nb-icon)) {\n  padding-left: calc(16px + 16px + 10px) !important;\n}\n  nb-menu.context-menu::before,   nb-menu.context-menu::after {\n  content: \"\";\n  position: absolute;\n  left: 50%;\n  transform: translateX(-50%);\n  width: 0;\n  height: 0;\n  border-left: 7px solid transparent;\n  border-right: 7px solid transparent;\n  pointer-events: none;\n}\n  nb-menu.context-menu::before {\n  top: -9px;\n  border-bottom: 8px solid rgba(255, 255, 255, 0.88);\n}\n  nb-menu.context-menu::after {\n  top: -8px;\n  border-bottom: 7px solid rgba(245, 251, 255, 0.92);\n}"] });


/***/ }),

/***/ 92302:
/*!********************************************!*\
  !*** ./src/app/@theme/components/index.ts ***!
  \********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "HeaderComponent": function() { return /* reexport safe */ _header_header_component__WEBPACK_IMPORTED_MODULE_0__.HeaderComponent; },
/* harmony export */   "FooterComponent": function() { return /* reexport safe */ _footer_footer_component__WEBPACK_IMPORTED_MODULE_1__.FooterComponent; },
/* harmony export */   "SearchInputComponent": function() { return /* reexport safe */ _search_input_search_input_component__WEBPACK_IMPORTED_MODULE_2__.SearchInputComponent; }
/* harmony export */ });
/* harmony import */ var _header_header_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./header/header.component */ 79825);
/* harmony import */ var _footer_footer_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./footer/footer.component */ 28035);
/* harmony import */ var _search_input_search_input_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./search-input/search-input.component */ 91604);





/***/ }),

/***/ 34048:
/*!****************************************************************!*\
  !*** ./src/app/@theme/components/message/message.component.ts ***!
  \****************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MessageComponent": function() { return /* binding */ MessageComponent; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ 16274);


function MessageComponent_div_0_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "You don't have any messages right now");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
} }
class MessageComponent {
    constructor() {
        this.data = [];
    }
    ngOnInit() {
    }
}
MessageComponent.ɵfac = function MessageComponent_Factory(t) { return new (t || MessageComponent)(); };
MessageComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: MessageComponent, selectors: [["skr-message"]], decls: 5, vars: 1, consts: [["class", "row", 4, "ngIf"], [1, "row", "border", "p-md-3", "mt-3"], [1, "col-md-12", "text-center"], [1, "cursor-pointer", "text-primary"], [1, "row"], [1, "col-md-12"]], template: function MessageComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](0, MessageComponent_div_0_Template, 4, 0, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "span", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4, "View all messages");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.data.length === 0);
    } }, directives: [_angular_common__WEBPACK_IMPORTED_MODULE_1__.NgIf], styles: [""], changeDetection: 0 });


/***/ }),

/***/ 16335:
/*!**************************************************************************!*\
  !*** ./src/app/@theme/components/notification/notification.component.ts ***!
  \**************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "NotificationComponent": function() { return /* binding */ NotificationComponent; }
/* harmony export */ });
/* harmony import */ var _core_data_code__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../@core/data/code */ 93605);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _core_api_notification_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../@core/api/notification.service */ 1645);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ngx-translate/core */ 81633);







function NotificationComponent_div_0_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "nb-spinner", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} }
function NotificationComponent_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](2, "nb-icon", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "p", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4, "You don't have any notifications right now");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
} }
function NotificationComponent_ng_container_2_div_1_div_13_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "span", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} }
function NotificationComponent_ng_container_2_div_1_Template(rf, ctx) { if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function NotificationComponent_ng_container_2_div_1_Template_div_click_0_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r9); const notification_r6 = restoredCtx.$implicit; const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2); return ctx_r8.onNotificationClick(notification_r6); });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](3, "nb-icon", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "div", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "div", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "strong", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "span", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](10, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](11, "p", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](13, NotificationComponent_ng_container_2_div_1_div_13_Template, 2, 0, "div", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    const notification_r6 = ctx.$implicit;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("unread", !notification_r6.is_read);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("icon", ctx_r3.notificationIcon(notification_r6.data == null ? null : notification_r6.data.type))("status", ctx_r3.notificationStatus(notification_r6.data == null ? null : notification_r6.data.type));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](notification_r6.title);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind2"](10, 8, notification_r6.notification_timestamp, "short"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](notification_r6.content);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !notification_r6.is_read);
} }
function NotificationComponent_ng_container_2_ng_template_2_div_9_tr_28_span_7_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    const item_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("(", item_r15.registration_payment_account_number, ")");
} }
function NotificationComponent_ng_container_2_ng_template_2_div_9_tr_28_div_8_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "a", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    const item_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("href", item_r15.registration_payment_slip, _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](4, 2, "Preview"), " ");
} }
function NotificationComponent_ng_container_2_ng_template_2_div_9_tr_28_button_18_Template(rf, ctx) { if (rf & 1) {
    const _r26 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "button", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function NotificationComponent_ng_container_2_ng_template_2_div_9_tr_28_button_18_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r26); const item_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit; const ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](4); return ctx_r24.openPaymentGatewayPay(item_r15.registration_payment_slip_pathfile); });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "i", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("\u00A0", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](3, 1, "PAY"), " ");
} }
function NotificationComponent_ng_container_2_ng_template_2_div_9_tr_28_span_19_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](2, 1, "other.menu_admission.candidate.list.registration_payment.unpaid"), " ");
} }
function NotificationComponent_ng_container_2_ng_template_2_div_9_tr_28_span_20_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](2, 1, "other.menu_admission.candidate.list.registration_payment.paid"), " ");
} }
function NotificationComponent_ng_container_2_ng_template_2_div_9_tr_28_span_21_i_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "i");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](2, 1, "other.menu_admission.candidate.list.registration_payment.waiting_for_verification"), " ");
} }
function NotificationComponent_ng_container_2_ng_template_2_div_9_tr_28_span_21_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](1, NotificationComponent_ng_container_2_ng_template_2_div_9_tr_28_span_21_i_1_Template, 3, 3, "i", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx_r21.isPaymentGateway);
} }
function NotificationComponent_ng_container_2_ng_template_2_div_9_tr_28_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "div", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](7, NotificationComponent_ng_container_2_ng_template_2_div_9_tr_28_span_7_Template, 2, 1, "span", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](8, NotificationComponent_ng_container_2_ng_template_2_div_9_tr_28_div_8_Template, 5, 4, "div", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](11, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](12, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](14, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](15, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](17, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](18, NotificationComponent_ng_container_2_ng_template_2_div_9_tr_28_button_18_Template, 4, 3, "button", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](19, NotificationComponent_ng_container_2_ng_template_2_div_9_tr_28_span_19_Template, 3, 3, "span", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](20, NotificationComponent_ng_container_2_ng_template_2_div_9_tr_28_span_20_Template, 3, 3, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](21, NotificationComponent_ng_container_2_ng_template_2_div_9_tr_28_span_21_Template, 2, 1, "span", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    const item_r15 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](item_r15.registration_payment_method);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", item_r15.registration_payment_holder_name, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", item_r15.registration_payment_method === "Bank Transfer");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", item_r15.registration_payment_method === "Bank Transfer");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](11, 11, item_r15.registration_payment_amount), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind2"](14, 13, item_r15.registration_payment_date, "dd LLLL yyyy"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](item_r15.registration_payment_notes);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", item_r15.is_payment_gateway);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", item_r15.registration_payment_status === false);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", item_r15.registration_payment_status === true);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", item_r15.registration_payment_status === null);
} }
function NotificationComponent_ng_container_2_ng_template_2_div_9_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "label", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "div", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "table", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "thead", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](11, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](12, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](14, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](15, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](17, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](18, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](19);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](20, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](21, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](22);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](23, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](24, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](26, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](27, "tbody", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](28, NotificationComponent_ng_container_2_ng_template_2_div_9_tr_28_Template, 22, 16, "tr", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](4, 8, "other.menu_admission.candidate.list.final_payment.registration_payment"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](11, 10, "other.menu_admission.candidate.list.registration_payment.payment_method"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](14, 12, "other.menu_admission.candidate.list.final_payment.payment_name"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](17, 14, "other.menu_admission.candidate.list.registration_payment.payment_amount"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](20, 16, "other.menu_admission.candidate.list.registration_payment.payment_date"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](23, 18, "other.menu_admission.candidate.list.registration_payment.payment_notes"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](26, 20, "other.menu_admission.candidate.list.registration_payment.payment_status"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r11.items.registration_payment);
} }
function NotificationComponent_ng_container_2_ng_template_2_ng_container_10_ng_container_1_tr_29_span_16_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](2, 1, "other.menu_admission.candidate.list.registration_payment.unpaid"), " ");
} }
function NotificationComponent_ng_container_2_ng_template_2_ng_container_10_ng_container_1_tr_29_span_17_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](2, 1, "other.menu_admission.candidate.list.registration_payment.paid"), " ");
} }
function NotificationComponent_ng_container_2_ng_template_2_ng_container_10_ng_container_1_tr_29_span_18_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "i");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](3, 1, "Partially Paid"), " ");
} }
function NotificationComponent_ng_container_2_ng_template_2_ng_container_10_ng_container_1_tr_29_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](5, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](8, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](11, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](12, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](14, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](15, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](16, NotificationComponent_ng_container_2_ng_template_2_ng_container_10_ng_container_1_tr_29_span_16_Template, 3, 3, "span", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](17, NotificationComponent_ng_container_2_ng_template_2_ng_container_10_ng_container_1_tr_29_span_17_Template, 3, 3, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](18, NotificationComponent_ng_container_2_ng_template_2_ng_container_10_ng_container_1_tr_29_span_18_Template, 4, 3, "span", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    const item_r31 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](item_r31.fee_name);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](5, 8, item_r31.fee_amount), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](8, 10, item_r31.payment), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](11, 12, item_r31.remaining), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind2"](14, 14, item_r31.due_date, "dd LLLL yyyy"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", item_r31.remaining === item_r31.fee_amount);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", item_r31.remaining === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", item_r31.remaining < item_r31.fee_amount && item_r31.remaining > 0);
} }
function NotificationComponent_ng_container_2_ng_template_2_ng_container_10_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "div", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "label", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "div", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "table", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "thead", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](10, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](12, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](13, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](15, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](16, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](18, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](19, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](20);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](21, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](22, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](23);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](24, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](25, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](26);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](27, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](28, "tbody", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](29, NotificationComponent_ng_container_2_ng_template_2_ng_container_10_ng_container_1_tr_29_Template, 19, 17, "tr", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](30, "div", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](31, "div", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](32, "div", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](33, "div", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](34, "label", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](35);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](36, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](37, "div", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](38);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](39, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](5, 10, "other.menu_admission.candidate.list.final_payment.final_admission_fee"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](12, 12, "other.menu_admission.candidate.list.completed.name_of_payment"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](15, 14, "other.menu_admission.candidate.list.completed.amount"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](18, 16, "other.menu_admission.candidate.list.completed.payment"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](21, 18, "other.menu_admission.candidate.list.completed.remaining"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](24, 20, "other.menu_admission.candidate.list.completed.due_date"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](27, 22, "Status"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r28.items.fee_relation);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](36, 24, "other.menu_admission.candidate.list.final_payment.total_remaining"), ":");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" Rp. ", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](39, 26, ctx_r28.items.total_remaining), " ");
} }
function NotificationComponent_ng_container_2_ng_template_2_ng_container_10_div_2_tr_28_span_9_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    const item_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("(", item_r36.final_bank_account_number, ")");
} }
function NotificationComponent_ng_container_2_ng_template_2_ng_container_10_div_2_tr_28_div_10_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "a", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    const item_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("href", item_r36.final_payment_slip, _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](4, 2, "Preview"), " ");
} }
function NotificationComponent_ng_container_2_ng_template_2_ng_container_10_div_2_tr_28_ng_container_18_span_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](2, "br");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    const item_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate2"](" ", item_r36.payment_method, " - ", item_r36.payment_channel, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("at ", item_r36.paid_at, " ");
} }
function NotificationComponent_ng_container_2_ng_template_2_ng_container_10_div_2_tr_28_ng_container_18_span_2_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    const item_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", item_r36.final_payment_method, " ");
} }
function NotificationComponent_ng_container_2_ng_template_2_ng_container_10_div_2_tr_28_ng_container_18_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](1, NotificationComponent_ng_container_2_ng_template_2_ng_container_10_div_2_tr_28_ng_container_18_span_1_Template, 4, 3, "span", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](2, NotificationComponent_ng_container_2_ng_template_2_ng_container_10_div_2_tr_28_ng_container_18_span_2_Template, 2, 1, "span", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const item_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", item_r36.confirmed);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !item_r36.confirmed && !item_r36.rejected);
} }
function NotificationComponent_ng_container_2_ng_template_2_ng_container_10_div_2_tr_28_span_20_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](2, 1, "other.menu_admission.candidate.list.registration_payment.unpaid"), " ");
} }
function NotificationComponent_ng_container_2_ng_template_2_ng_container_10_div_2_tr_28_span_21_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](2, 1, "Rejected"), " ");
} }
function NotificationComponent_ng_container_2_ng_template_2_ng_container_10_div_2_tr_28_span_22_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](2, 1, "other.menu_admission.candidate.list.registration_payment.paid"), " ");
} }
function NotificationComponent_ng_container_2_ng_template_2_ng_container_10_div_2_tr_28_span_23_button_6_Template(rf, ctx) { if (rf & 1) {
    const _r54 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "button", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function NotificationComponent_ng_container_2_ng_template_2_ng_container_10_div_2_tr_28_span_23_button_6_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r54); const item_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit; const ctx_r52 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](5); return ctx_r52.openPaymentGatewayPay(item_r36.final_payment_slip_pathfile); });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "i", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("\u00A0", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](3, 1, "PAY"), " ");
} }
function NotificationComponent_ng_container_2_ng_template_2_ng_container_10_div_2_tr_28_span_23_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "i");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](4, "br");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](5, "br");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](6, NotificationComponent_ng_container_2_ng_template_2_ng_container_10_div_2_tr_28_span_23_button_6_Template, 4, 3, "button", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    const item_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](3, 2, "other.menu_admission.candidate.list.registration_payment.waiting_for_verification"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", item_r36.confirmed === null && item_r36.rejected === null && item_r36.is_payment_gateway);
} }
function NotificationComponent_ng_container_2_ng_template_2_ng_container_10_div_2_tr_28_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "div", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "div", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](9, NotificationComponent_ng_container_2_ng_template_2_ng_container_10_div_2_tr_28_span_9_Template, 2, 1, "span", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](10, NotificationComponent_ng_container_2_ng_template_2_ng_container_10_div_2_tr_28_div_10_Template, 5, 4, "div", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](11, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](13, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](14, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](16, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](17, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](18, NotificationComponent_ng_container_2_ng_template_2_ng_container_10_div_2_tr_28_ng_container_18_Template, 3, 2, "ng-container", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](19, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](20, NotificationComponent_ng_container_2_ng_template_2_ng_container_10_div_2_tr_28_span_20_Template, 3, 3, "span", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](21, NotificationComponent_ng_container_2_ng_template_2_ng_container_10_div_2_tr_28_span_21_Template, 3, 3, "span", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](22, NotificationComponent_ng_container_2_ng_template_2_ng_container_10_div_2_tr_28_span_22_Template, 3, 3, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](23, NotificationComponent_ng_container_2_ng_template_2_ng_container_10_div_2_tr_28_span_23_Template, 7, 4, "span", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    const item_r36 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", item_r36.final_payment_method, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", item_r36.final_holder_deposito_name, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", item_r36.final_payment_method === "Bank Transfer");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", item_r36.final_payment_method === "Bank Transfer" && item_r36.final_payment_slip);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("Rp.", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](13, 11, item_r36.final_payment_amount), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind2"](16, 13, item_r36.final_payment_date, "dd LLLL yyyy"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", item_r36.is_payment_gateway);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", item_r36.final_payment_amount === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", item_r36.confirmed === null && item_r36.rejected === true);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", item_r36.confirmed && item_r36.rejected === null);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", item_r36.confirmed === null && item_r36.rejected === null);
} }
function NotificationComponent_ng_container_2_ng_template_2_ng_container_10_div_2_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "label", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "div", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "table", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "thead", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "tr");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](11, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](12, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](14, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](15, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](17, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](18, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](19);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](20, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](21, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](22);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](23, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](24, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](26, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](27, "tbody", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](28, NotificationComponent_ng_container_2_ng_template_2_ng_container_10_div_2_tr_28_Template, 24, 16, "tr", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](4, 8, "other.menu_admission.candidate.list.final_payment.final_payment"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](11, 10, "other.menu_admission.candidate.list.registration_payment.payment_method"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](14, 12, "other.menu_admission.candidate.list.registration_payment.account_name"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](17, 14, "other.menu_admission.candidate.list.registration_payment.payment_amount"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](20, 16, "other.menu_admission.candidate.list.registration_payment.payment_date"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](23, 18, "other.menu_admission.candidate.list.registration_payment.payment_notes"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](26, 20, "other.menu_admission.candidate.list.registration_payment.payment_status"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r29.items.final_payment);
} }
function NotificationComponent_ng_container_2_ng_template_2_ng_container_10_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](1, NotificationComponent_ng_container_2_ng_template_2_ng_container_10_ng_container_1_Template, 40, 28, "ng-container", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](2, NotificationComponent_ng_container_2_ng_template_2_ng_container_10_div_2_Template, 29, 22, "div", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r12.items.fee_relation.length > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r12.items.final_payment);
} }
function NotificationComponent_ng_container_2_ng_template_2_div_11_Template(rf, ctx) { if (rf & 1) {
    const _r57 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "div", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "button", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function NotificationComponent_ng_container_2_ng_template_2_div_11_Template_button_click_3_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r57); const ctx_r56 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3); return ctx_r56.confirmPayment(true); });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "button", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function NotificationComponent_ng_container_2_ng_template_2_div_11_Template_button_click_6_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r57); const ctx_r58 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3); return ctx_r58.confirmPayment(false); });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](8, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("nbSpinner", ctx_r13.loading.confirmation)("disabled", ctx_r13.loading.confirmation);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](5, 6, "other.menu_admission.candidate.list.registration_payment.accept"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("nbSpinner", ctx_r13.loading.confirmation)("disabled", ctx_r13.loading.confirmation);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](8, 8, "other.menu_admission.candidate.list.registration_payment.reject"));
} }
function NotificationComponent_ng_container_2_ng_template_2_Template(rf, ctx) { if (rf & 1) {
    const _r60 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "div", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "h5", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "button", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function NotificationComponent_ng_container_2_ng_template_2_Template_button_click_5_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r60); const ref_r10 = restoredCtx.dialogRef; return ref_r10.close(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "span", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7, "\u00D7");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "div", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](9, NotificationComponent_ng_container_2_ng_template_2_div_9_Template, 29, 22, "div", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](10, NotificationComponent_ng_container_2_ng_template_2_ng_container_10_Template, 3, 2, "ng-container", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](11, NotificationComponent_ng_container_2_ng_template_2_div_11_Template, 9, 10, "div", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](12, "div", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](13, "div", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](14, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](15, "button", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function NotificationComponent_ng_container_2_ng_template_2_Template_button_click_15_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r60); const ref_r10 = restoredCtx.dialogRef; return ref_r10.close(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](17, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("nbSpinner", ctx_r5.loading.payment);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](4, 6, "other.menu_admission.candidate.list.registration_payment.payment_detail"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r5.items.registration_payment.length > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx_r5.registrationOnly);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx_r5.isPaymentGateway && ctx_r5.lastPaymentNeedApproval);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](17, 8, "main.close"));
} }
function NotificationComponent_ng_container_2_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](1, NotificationComponent_ng_container_2_div_1_Template, 14, 11, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](2, NotificationComponent_ng_container_2_ng_template_2_Template, 18, 10, "ng-template", null, 8, _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r2.notifications);
} }
class NotificationComponent {
    constructor(notificationService, router, toastr, ref) {
        this.notificationService = notificationService;
        this.router = router;
        this.toastr = toastr;
        this.ref = ref;
        this.notifications = [];
        this.loading = false;
    }
    ngOnInit() {
        this.fetchNotifications();
    }
    fetchNotifications() {
        this.loading = true;
        this.notificationService.getList(4).subscribe((res) => {
            if (res.status) {
                this.notifications = res.data || [];
            }
            else {
                this.toastr.danger(res.message, _core_data_code__WEBPACK_IMPORTED_MODULE_0__.code.error.error);
            }
            this.loading = false;
            this.ref.detectChanges();
        }, () => {
            this.loading = false;
            this.ref.detectChanges();
        });
    }
    onNotificationClick(notification) {
        var _a;
        if (!notification.is_read) {
            this.notificationService.markAsRead(4, notification.pk, notification.sk).subscribe();
        }
        const link = (_a = notification.data) === null || _a === void 0 ? void 0 : _a.link;
        if (link) {
            this.router.navigateByUrl(link);
        }
    }
    viewAll() {
        this.router.navigate(['/pages/notification']);
    }
    notificationIcon(type) {
        const iconMap = {
            registration_payment: 'credit-card-outline',
            payment_registration_confirmation_waiting: 'clock-outline',
            payment_final_confirmation_waiting: 'clock-outline',
            candidate: 'people-outline',
            test: 'file-text-outline',
        };
        return iconMap[type] || 'bell-outline';
    }
    notificationStatus(type) {
        const statusMap = {
            registration_payment: 'warning',
            payment_registration_confirmation_waiting: 'info',
            payment_final_confirmation_waiting: 'info',
        };
        return statusMap[type] || 'primary';
    }
}
NotificationComponent.ɵfac = function NotificationComponent_Factory(t) { return new (t || NotificationComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_core_api_notification_service__WEBPACK_IMPORTED_MODULE_1__.NotificationService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_3__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_4__.NbToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_2__.ChangeDetectorRef)); };
NotificationComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({ type: NotificationComponent, selectors: [["skr-notification"]], decls: 3, vars: 3, consts: [["class", "text-center py-3", 4, "ngIf"], [4, "ngIf"], [1, "text-center", "py-3"], ["size", "small"], [1, "text-center", "py-3", "text-hint"], ["icon", "bell-outline", 2, "font-size", "24px"], [1, "mt-2", "mb-0", "small"], ["class", "notification-item", 3, "unread", "click", 4, "ngFor", "ngForOf"], ["modalPayment", ""], [1, "notification-item", 3, "click"], [1, "d-flex", "align-items-start"], [1, "notification-icon", "mr-2"], [3, "icon", "status"], [1, "notification-content", "flex-grow-1"], [1, "d-flex", "justify-content-between", "align-items-start"], [1, "notification-title"], [1, "text-hint", "ml-2", "text-nowrap", "text-xs"], [1, "notification-message", "mb-0"], ["class", "unread-dot ml-1", 4, "ngIf"], [1, "unread-dot", "ml-1"], [1, "badge-dot"], [1, "modal-content", 3, "nbSpinner"], [1, "modal-header"], [1, "modal-title"], ["aria-label", "Close", "type", "button", 1, "close", 3, "click"], ["aria-hidden", "true"], [1, "modal-body"], ["class", "row", 4, "ngIf"], [1, "modal-footer"], [1, "row"], [1, "col-md-12"], ["nbButton", "", "status", "danger", 3, "click"], [1, "label", "font-weight-bold"], [1, "table-responsive"], [1, "table", "table-bordered"], [1, "thead-dark", "text-center"], [1, "text-center"], [4, "ngFor", "ngForOf"], ["class", "btn btn-primary button-sokrates payment-connect", 3, "click", 4, "ngIf"], ["class", "text-danger font-weight-bold", 4, "ngIf"], ["class", "text-success font-weight-bold", 4, "ngIf"], ["class", "text-warning font-weight-bold", 4, "ngIf"], ["target", "_blank", 1, "text-decoration-none", "font-weight-bold", "text-success", 3, "href"], [1, "btn", "btn-primary", "button-sokrates", "payment-connect", 3, "click"], [1, "fa", "fa-check-circle"], [1, "text-danger", "font-weight-bold"], [1, "text-success", "font-weight-bold"], [1, "text-warning", "font-weight-bold"], [1, "col-md-4"], [1, "form-row"], [1, "col-md-6"], [1, "col-md-12", "align-items-center"], ["nbButton", "", "size", "small", "status", "success", 1, "mr-2", 3, "nbSpinner", "disabled", "click"], ["nbButton", "", "size", "small", "status", "danger", 3, "nbSpinner", "disabled", "click"]], template: function NotificationComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](0, NotificationComponent_div_0_Template, 2, 0, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](1, NotificationComponent_ng_container_1_Template, 5, 0, "ng-container", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](2, NotificationComponent_ng_container_2_Template, 4, 1, "ng-container", 1);
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.loading);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx.loading && ctx.notifications.length === 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx.loading && ctx.notifications.length > 0);
    } }, directives: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_4__.NbSpinnerComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_4__.NbIconComponent, _angular_common__WEBPACK_IMPORTED_MODULE_5__.NgForOf, _nebular_theme__WEBPACK_IMPORTED_MODULE_4__.NbSpinnerDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_4__.NbButtonComponent], pipes: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.DatePipe, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_6__.TranslatePipe, _angular_common__WEBPACK_IMPORTED_MODULE_5__.DecimalPipe], styles: [".notification-item[_ngcontent-%COMP%] {\n  padding: 0.5rem 0.75rem;\n  cursor: pointer;\n  transition: background-color 0.15s ease;\n}\n.notification-item[_ngcontent-%COMP%]:hover {\n  background-color: rgba(0, 0, 0, 0.03);\n}\n.notification-item.unread[_ngcontent-%COMP%] {\n  background-color: rgba(0, 0, 0, 0.02);\n}\n.notification-item.unread[_ngcontent-%COMP%]   .notification-title[_ngcontent-%COMP%] {\n  font-weight: var(--font-weight-bold);\n}\n.notification-item[_ngcontent-%COMP%]   .notification-icon[_ngcontent-%COMP%] {\n  width: 1.5rem;\n  height: 1.5rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.notification-item[_ngcontent-%COMP%]   .notification-icon[_ngcontent-%COMP%]   nb-icon[_ngcontent-%COMP%] {\n  font-size: 1rem;\n}\n.notification-item[_ngcontent-%COMP%]   .notification-content[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.notification-item[_ngcontent-%COMP%]   .notification-content[_ngcontent-%COMP%]   .notification-title[_ngcontent-%COMP%] {\n  font-size: 0.8125rem;\n  line-height: 1.3;\n}\n.notification-item[_ngcontent-%COMP%]   .notification-content[_ngcontent-%COMP%]   .notification-message[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: var(--gray-400);\n  line-height: 1.3;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.notification-item[_ngcontent-%COMP%]   .unread-dot[_ngcontent-%COMP%] {\n  width: 0.75rem;\n  flex-shrink: 0;\n  display: flex;\n  justify-content: center;\n  padding-top: 0.25rem;\n}\n.notification-item[_ngcontent-%COMP%]   .unread-dot[_ngcontent-%COMP%]   .badge-dot[_ngcontent-%COMP%] {\n  width: 0.375rem;\n  height: 0.375rem;\n  border-radius: 50%;\n  background-color: var(--primary-color);\n  display: inline-block;\n}"], changeDetection: 0 });


/***/ }),

/***/ 91301:
/*!**********************************************************************!*\
  !*** ./src/app/@theme/components/pagination/pagination.component.ts ***!
  \**********************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DEFAULT_PAGE_SIZE": function() { return /* binding */ DEFAULT_PAGE_SIZE; },
/* harmony export */   "PaginationComponent": function() { return /* binding */ PaginationComponent; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _core_utils_list_pagination_dock_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../@core/utils/list-pagination-dock.service */ 78200);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ngx-translate/core */ 81633);





function PaginationComponent_div_0_div_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate5"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](3, 5, "main.showing"), " ", ctx_r1.startIndex, " - ", ctx_r1.endIndex, " ", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](4, 7, "main.of"), " ", ctx_r1.totalElements, " ");
} }
function PaginationComponent_div_0_div_2_button_3_Template(rf, ctx) { if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "button", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function PaginationComponent_div_0_div_2_button_3_Template_button_click_0_listener() { const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r6); const page_r4 = restoredCtx.$implicit; const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](3); return ctx_r5.goToPage(page_r4); });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
} if (rf & 2) {
    const page_r4 = ctx.$implicit;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵclassProp"]("active", page_r4 === ctx_r3.currentPage);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", page_r4, " ");
} }
function PaginationComponent_div_0_div_2_Template(rf, ctx) { if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "button", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function PaginationComponent_div_0_div_2_Template_button_click_1_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r8); const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2); return ctx_r7.goToPage(ctx_r7.currentPage - 1); });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](2, "i", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](3, PaginationComponent_div_0_div_2_button_3_Template, 2, 3, "button", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "button", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function PaginationComponent_div_0_div_2_Template_button_click_4_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r8); const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2); return ctx_r9.goToPage(ctx_r9.currentPage + 1); });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](5, "i", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", ctx_r2.currentPage <= 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngForOf", ctx_r2.pages);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", ctx_r2.currentPage >= ctx_r2.totalPages);
} }
function PaginationComponent_div_0_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](1, PaginationComponent_div_0_div_1_Template, 5, 9, "div", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](2, PaginationComponent_div_0_div_2_Template, 6, 3, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r0.showTotal);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r0.totalPages > 1);
} }
const DEFAULT_PAGE_SIZE = 50;
class PaginationComponent {
    constructor(listPaginationDock) {
        this.listPaginationDock = listPaginationDock;
        this.currentPage = 1;
        this.totalElements = 0;
        this.pageSize = DEFAULT_PAGE_SIZE;
        this.showTotal = true;
        /** When true, render controls in the fixed app footer instead of inline. */
        this.dockToFooter = false;
        this.pageChange = new _angular_core__WEBPACK_IMPORTED_MODULE_1__.EventEmitter();
        this.pages = [];
        this.totalPages = 1;
        this.startIndex = 0;
        this.endIndex = 0;
    }
    ngOnChanges(changes) {
        this.update();
        if (changes.dockToFooter && !this.dockToFooter && !changes.dockToFooter.firstChange) {
            this.listPaginationDock.clear();
        }
        this.syncDock();
    }
    ngOnDestroy() {
        if (this.dockToFooter) {
            this.listPaginationDock.clear();
        }
    }
    update() {
        this.totalPages = Math.max(1, Math.ceil((this.totalElements || 0) / this.pageSize));
        if (this.currentPage > this.totalPages) {
            this.currentPage = this.totalPages;
        }
        this.startIndex = this.totalElements === 0 ? 0 : (this.currentPage - 1) * this.pageSize + 1;
        this.endIndex = Math.min(this.currentPage * this.pageSize, this.totalElements);
        const windowSize = 5;
        let start = Math.max(1, this.currentPage - Math.floor(windowSize / 2));
        const end = Math.min(this.totalPages, start + windowSize - 1);
        start = Math.max(1, end - windowSize + 1);
        this.pages = [];
        for (let page = start; page <= end; page++) {
            this.pages.push(page);
        }
    }
    goToPage(page) {
        if (page < 1 || page > this.totalPages || page === this.currentPage) {
            return;
        }
        this.currentPage = page;
        this.pageChange.emit(page);
    }
    syncDock() {
        if (!this.dockToFooter) {
            // Another instance may own the footer dock; do not clear here.
            return;
        }
        if (!(this.showTotal || this.totalPages > 1) || this.totalElements <= 0) {
            this.listPaginationDock.clear();
            return;
        }
        this.listPaginationDock.publish({
            currentPage: this.currentPage,
            totalElements: this.totalElements,
            pageSize: this.pageSize,
            showTotal: this.showTotal,
            onPageChange: (page) => this.pageChange.emit(page),
        });
    }
}
PaginationComponent.ɵfac = function PaginationComponent_Factory(t) { return new (t || PaginationComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_core_utils_list_pagination_dock_service__WEBPACK_IMPORTED_MODULE_0__.ListPaginationDockService)); };
PaginationComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({ type: PaginationComponent, selectors: [["skr-pagination"]], inputs: { currentPage: "currentPage", totalElements: "totalElements", pageSize: "pageSize", showTotal: "showTotal", dockToFooter: "dockToFooter" }, outputs: { pageChange: "pageChange" }, features: [_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵNgOnChangesFeature"]], decls: 1, vars: 1, consts: [["class", "pagination-container", 4, "ngIf"], [1, "pagination-container"], ["class", "pagination-info", 4, "ngIf"], ["class", "pagination-controls", 4, "ngIf"], [1, "pagination-info"], [1, "pagination-controls"], ["type", "button", "aria-label", "Previous page", 1, "pagination-btn", "pagination-prev", 3, "disabled", "click"], [1, "fas", "fa-chevron-left"], ["class", "pagination-btn", "type", "button", 3, "active", "click", 4, "ngFor", "ngForOf"], ["type", "button", "aria-label", "Next page", 1, "pagination-btn", "pagination-next", 3, "disabled", "click"], [1, "fas", "fa-chevron-right"], ["type", "button", 1, "pagination-btn", 3, "click"]], template: function PaginationComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](0, PaginationComponent_div_0_Template, 3, 2, "div", 0);
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", !ctx.dockToFooter && (ctx.showTotal || ctx.totalPages > 1));
    } }, directives: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_2__.NgForOf], pipes: [_ngx_translate_core__WEBPACK_IMPORTED_MODULE_3__.TranslatePipe], styles: [".pagination-container[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: var(--spacing-md) 0;\n  grid-gap: var(--spacing-md);\n  gap: var(--spacing-md);\n  flex-wrap: wrap;\n}\n\n.pagination-info[_ngcontent-%COMP%] {\n  font-size: var(--font-size-sm);\n  color: var(--gray-700);\n  font-weight: var(--font-weight-medium);\n}\n\n.pagination-controls[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  grid-gap: var(--spacing-sm);\n  gap: var(--spacing-sm);\n}\n\n.pagination-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 32px;\n  height: 32px;\n  padding: 0 var(--spacing-sm);\n  border: 1px solid var(--border-light);\n  border-radius: var(--border-radius-sm);\n  background: var(--white);\n  color: var(--gray-700);\n  font-size: var(--font-size-sm);\n  font-weight: var(--font-weight-medium);\n  font-family: var(--font-family-primary);\n  cursor: pointer;\n  transition: var(--transition-fast);\n}\n\n.pagination-btn[_ngcontent-%COMP%]:hover:not(:disabled):not(.active) {\n  background: var(--gray-50);\n  border-color: var(--primary-color);\n  color: var(--primary-color);\n}\n\n.pagination-btn.active[_ngcontent-%COMP%] {\n  background: var(--primary-color);\n  border-color: var(--primary-color);\n  color: var(--white);\n  font-weight: var(--font-weight-semibold);\n  pointer-events: none;\n}\n\n.pagination-btn[_ngcontent-%COMP%]:disabled {\n  background: var(--gray-100);\n  border-color: var(--border-light);\n  color: var(--gray-400);\n  cursor: not-allowed;\n}\n\n.pagination-prev[_ngcontent-%COMP%], .pagination-next[_ngcontent-%COMP%] {\n  font-size: var(--font-size-xs);\n}\n\n@media (max-width: 768px) {\n  .pagination-container[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: center;\n    grid-gap: var(--spacing-md);\n    gap: var(--spacing-md);\n  }\n\n  .pagination-info[_ngcontent-%COMP%] {\n    text-align: center;\n  }\n\n  .pagination-btn[_ngcontent-%COMP%] {\n    min-width: 30px;\n    height: 30px;\n    font-size: var(--font-size-xs);\n  }\n}"] });


/***/ }),

/***/ 91604:
/*!**************************************************************************!*\
  !*** ./src/app/@theme/components/search-input/search-input.component.ts ***!
  \**************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SearchInputComponent": function() { return /* binding */ SearchInputComponent; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 42741);


const _c0 = ["input"];
class SearchInputComponent {
    constructor() {
        this.search = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
        this.isInputShown = false;
    }
    showInput() {
        this.isInputShown = true;
        this.input.nativeElement.focus();
    }
    hideInput() {
        this.isInputShown = false;
    }
    onInput(val) {
        this.search.emit(val);
    }
}
SearchInputComponent.ɵfac = function SearchInputComponent_Factory(t) { return new (t || SearchInputComponent)(); };
SearchInputComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: SearchInputComponent, selectors: [["skr-search-input"]], viewQuery: function SearchInputComponent_Query(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵviewQuery"](_c0, 7);
    } if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵloadQuery"]()) && (ctx.input = _t.first);
    } }, outputs: { search: "search" }, decls: 3, vars: 2, consts: [[1, "control-icon", "ion", "ion-ios-search", 3, "click"], ["placeholder", "Type your search request here...", 3, "blur", "input"], ["input", ""]], template: function SearchInputComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "i", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function SearchInputComponent_Template_i_click_0_listener() { return ctx.showInput(); });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "input", 1, 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("blur", function SearchInputComponent_Template_input_blur_1_listener() { return ctx.hideInput(); })("input", function SearchInputComponent_Template_input_input_1_listener($event) { return ctx.onInput($event); });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassProp"]("hidden", !ctx.isInputShown);
    } }, styles: ["[_nghost-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n[_nghost-%COMP%]   i.control-icon[_ngcontent-%COMP%]::before {\n  font-size: 2.3rem;\n}\n[_nghost-%COMP%]   i.control-icon[_ngcontent-%COMP%]:hover {\n  cursor: pointer;\n}\n[_nghost-%COMP%]   input[_ngcontent-%COMP%] {\n  border: none;\n  outline: none;\n  margin-left: 1rem;\n  width: 15rem;\n  transition: width 0.2s ease;\n}\n[_nghost-%COMP%]   input.hidden[_ngcontent-%COMP%] {\n  width: 0;\n  margin: 0;\n}\n[_nghost-%COMP%]     search-input input {\n  background: transparent;\n}"] });


/***/ }),

/***/ 43107:
/*!******************************************************************************!*\
  !*** ./src/app/@theme/components/status-loading/status-loading.component.ts ***!
  \******************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StatusLoadingComponent": function() { return /* binding */ StatusLoadingComponent; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ 16274);


function StatusLoadingComponent_span_0_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "span", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, ".");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5, ".");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](7, ".");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngStyle", ctx_r0.styles);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx_r0.text);
} }
class StatusLoadingComponent {
    constructor() {
        this.textColor = '#f6a608';
        this.text = 'Loading';
        this.styles = {
            color: '#f6a608',
        };
    }
    ngOnInit() {
        if (this.textColor) {
            this.styles.color = this.textColor;
        }
    }
}
StatusLoadingComponent.ɵfac = function StatusLoadingComponent_Factory(t) { return new (t || StatusLoadingComponent)(); };
StatusLoadingComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: StatusLoadingComponent, selectors: [["skr-status-loading"]], inputs: { show: "show", textColor: "textColor", text: "text" }, decls: 1, vars: 1, consts: [["class", "status-loading", 3, "ngStyle", 4, "ngIf"], [1, "status-loading", 3, "ngStyle"]], template: function StatusLoadingComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](0, StatusLoadingComponent_span_0_Template, 8, 2, "span", 0);
    } if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.show);
    } }, directives: [_angular_common__WEBPACK_IMPORTED_MODULE_1__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_1__.NgStyle], styles: ["@charset \"UTF-8\";\n\n@keyframes loading-blink {\n  0% {\n    opacity: 0.25;\n  }\n  20% {\n    opacity: 1;\n  }\n  100% {\n    opacity: 0.25;\n  }\n}\n.status-loading[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  grid-gap: 2px;\n  gap: 2px;\n  font-family: var(--font-family-primary);\n  font-size: var(--text-sm);\n  line-height: var(--line-height-sm);\n  font-weight: var(--font-weight-medium);\n  font-style: normal;\n  color: var(--brand-500);\n}\n.status-loading[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 1.25em;\n  line-height: 0;\n  animation-name: loading-blink;\n  animation-duration: 1.4s;\n  animation-iteration-count: infinite;\n  animation-fill-mode: both;\n}\n.status-loading[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:nth-child(2) {\n  animation-delay: 0.2s;\n}\n.status-loading[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:nth-child(3) {\n  animation-delay: 0.4s;\n}\n  .ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"] });


/***/ }),

/***/ 16410:
/*!****************************************************************!*\
  !*** ./src/app/@theme/directives/sortable-column.directive.ts ***!
  \****************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SortableColumnDirective": function() { return /* binding */ SortableColumnDirective; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @swimlane/ngx-datatable */ 85297);



class SortableColumnDirective {
    constructor() {
        this.sort = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
        this.dir = null;
    }
    ngOnChanges(changes) {
        if (changes.pageParam || changes.column) {
            this.syncState();
        }
    }
    syncState() {
        if (!this.column || !this.column.sortable || !this.pageParam || !this.pageParam.sorts) {
            this.dir = null;
            return;
        }
        const current = this.pageParam.sorts.find((s) => s.prop === this.column.prop);
        if (!current) {
            this.dir = null;
            return;
        }
        this.dir = current.dir === _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_1__.SortDirection.desc ? 'desc' : 'asc';
    }
    onClick() {
        if (!this.column || !this.column.sortable) {
            return;
        }
        const nextDir = this.dir === 'asc' ? 'desc' : 'asc';
        this.dir = nextDir;
        this.sort.emit({ prop: this.column.prop, dir: nextDir });
    }
}
SortableColumnDirective.ɵfac = function SortableColumnDirective_Factory(t) { return new (t || SortableColumnDirective)(); };
SortableColumnDirective.ɵdir = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineDirective"]({ type: SortableColumnDirective, selectors: [["", "skrSortableColumn", ""]], hostBindings: function SortableColumnDirective_HostBindings(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function SortableColumnDirective_click_HostBindingHandler() { return ctx.onClick(); });
    } }, inputs: { column: ["skrSortableColumn", "column"], pageParam: "pageParam" }, outputs: { sort: "sort" }, exportAs: ["skrSortableColumn"], features: [_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵNgOnChangesFeature"]] });


/***/ }),

/***/ 35340:
/*!*****************************************!*\
  !*** ./src/app/@theme/layouts/index.ts ***!
  \*****************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OneColumnLayoutComponent": function() { return /* reexport safe */ _one_column_one_column_layout__WEBPACK_IMPORTED_MODULE_0__.OneColumnLayoutComponent; },
/* harmony export */   "TwoColumnsLayoutComponent": function() { return /* reexport safe */ _two_columns_two_columns_layout__WEBPACK_IMPORTED_MODULE_1__.TwoColumnsLayoutComponent; },
/* harmony export */   "ThreeColumnsLayoutComponent": function() { return /* reexport safe */ _three_columns_three_columns_layout__WEBPACK_IMPORTED_MODULE_2__.ThreeColumnsLayoutComponent; }
/* harmony export */ });
/* harmony import */ var _one_column_one_column_layout__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./one-column/one-column.layout */ 9489);
/* harmony import */ var _two_columns_two_columns_layout__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./two-columns/two-columns.layout */ 39424);
/* harmony import */ var _three_columns_three_columns_layout__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./three-columns/three-columns.layout */ 64258);





/***/ }),

/***/ 9489:
/*!****************************************************************!*\
  !*** ./src/app/@theme/layouts/one-column/one-column.layout.ts ***!
  \****************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OneColumnLayoutComponent": function() { return /* binding */ OneColumnLayoutComponent; }
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 6006);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs/operators */ 27194);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs/operators */ 88561);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ngx-translate/core */ 81633);
/* harmony import */ var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../@core/api/auth.service */ 20586);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var xng_breadcrumb__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! xng-breadcrumb */ 3496);
/* harmony import */ var _core_utils_step_tip_dock_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../@core/utils/step-tip-dock.service */ 32156);
/* harmony import */ var _components_header_header_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../components/header/header.component */ 79825);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _components_footer_footer_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../components/footer/footer.component */ 28035);












function OneColumnLayoutComponent_nb_sidebar_3_Template(rf, ctx) { if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "nb-sidebar", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("stateChange", function OneColumnLayoutComponent_nb_sidebar_3_Template_nb_sidebar_stateChange_0_listener($event) { _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r7); const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](); return ctx_r6.onSidebarStateChange($event); });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵprojection"](1, 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
} }
function OneColumnLayoutComponent_div_5_Template(rf, ctx) { if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function OneColumnLayoutComponent_div_5_Template_div_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r9); const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](); return ctx_r8.closeSidebarOnMobile(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
} if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵclassProp"]("show", ctx_r1.isSidebarOpen);
} }
function OneColumnLayoutComponent_ng_container_8_nb_icon_1_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "nb-icon", 16);
} if (rf & 2) {
    const info_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]().info;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("icon", info_r11);
} }
function OneColumnLayoutComponent_ng_container_8_ng_container_2_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "span", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const breadcrumb_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](3, 1, breadcrumb_r10));
} }
function OneColumnLayoutComponent_ng_container_8_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](1, OneColumnLayoutComponent_ng_container_8_nb_icon_1_Template, 1, 1, "nb-icon", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](2, OneColumnLayoutComponent_ng_container_8_ng_container_2_Template, 4, 3, "ng-container", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
} if (rf & 2) {
    const info_r11 = ctx.info;
    const first_r12 = ctx.first;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", info_r11);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", !first_r12);
} }
function OneColumnLayoutComponent_ng_template_9_Template(rf, ctx) { if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "nb-icon", 18);
} }
function OneColumnLayoutComponent_button_12_Template(rf, ctx) { if (rf & 1) {
    const _r18 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "button", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function OneColumnLayoutComponent_button_12_Template_button_click_0_listener() { _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r18); const ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](); return ctx_r17.onTipDockClick(); });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](2, "img", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
} if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](1, 1, "other.menu_admission.candidate.list.step_tip.title"));
} }
const _c0 = [[["router-outlet"]], [["nb-menu"]]];
const _c1 = ["router-outlet", "nb-menu"];
class OneColumnLayoutComponent {
    constructor(translate, authService, ref, sidebarService, menuService, breakpointService, themeService, router, breadcrumbService, stepTipDock) {
        this.translate = translate;
        this.authService = authService;
        this.ref = ref;
        this.sidebarService = sidebarService;
        this.menuService = menuService;
        this.breakpointService = breakpointService;
        this.themeService = themeService;
        this.router = router;
        this.breadcrumbService = breadcrumbService;
        this.stepTipDock = stepTipDock;
        this.hideSidebar = false;
        this.now = Date.now();
        this.isSidebarOpen = false;
        this.isMobile = false;
        this.tipDocked = false;
        this.destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_5__.Subject();
    }
    ngOnInit() {
        this.lang = this.translate.currentLang;
        this.refreshBreadcrumbs();
        this.stepTipDock.docked$
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.takeUntil)(this.destroy$))
            .subscribe((docked) => {
            this.tipDocked = docked;
            this.ref.detectChanges();
        });
        this.translate.onLangChange
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.takeUntil)(this.destroy$))
            .subscribe(() => {
            this.lang = this.translate.currentLang;
            this.ref.detectChanges();
        });
        const { md } = this.breakpointService.getBreakpointsMap();
        this.themeService
            .onMediaQueryChange()
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.map)(([, currentBreakpoint]) => currentBreakpoint.width < md), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.takeUntil)(this.destroy$))
            .subscribe((isMobile) => {
            this.isMobile = isMobile;
            this.ref.detectChanges();
        });
        // Tutup sidebar setelah menu dipilih
        this.menuService
            .onItemClick()
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.takeUntil)(this.destroy$))
            .subscribe(({ item }) => {
            var _a;
            const isMobileNow = window.innerWidth < this.breakpointService.getBreakpointsMap().md;
            const isLeafItem = !!item.link || !((_a = item.children) === null || _a === void 0 ? void 0 : _a.length);
            if (isMobileNow && isLeafItem) {
                this.sidebarService.collapse('menu-sidebar');
                this.isSidebarOpen = false;
                this.ref.detectChanges();
            }
        });
    }
    onSidebarStateChange(state) {
        this.isSidebarOpen = state === 'expanded';
        this.ref.detectChanges();
    }
    closeSidebarOnMobile() {
        this.sidebarService.collapse('menu-sidebar');
        this.isSidebarOpen = false;
        this.ref.detectChanges();
    }
    onTipDockClick() {
        this.stepTipDock.requestOpen();
    }
    /** xng-breadcrumb can miss the first emit when layout mounts after navigation (HMR / late init). */
    refreshBreadcrumbs() {
        if (!this.router.navigated) {
            return;
        }
        const svc = this.breadcrumbService;
        if (typeof svc.setupBreadcrumbs === 'function') {
            svc.setupBreadcrumbs(this.router.routerState.snapshot.root);
        }
    }
    ngOnDestroy() {
        this.destroy$.next();
        this.destroy$.complete();
    }
}
OneColumnLayoutComponent.ɵfac = function OneColumnLayoutComponent_Factory(t) { return new (t || OneColumnLayoutComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_8__.TranslateService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_0__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_4__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbSidebarService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbMenuService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbMediaBreakpointsService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbThemeService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_10__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](xng_breadcrumb__WEBPACK_IMPORTED_MODULE_11__.BreadcrumbService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_core_utils_step_tip_dock_service__WEBPACK_IMPORTED_MODULE_1__.StepTipDockService)); };
OneColumnLayoutComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({ type: OneColumnLayoutComponent, selectors: [["skr-one-column-layout"]], inputs: { hideSidebar: "hideSidebar" }, ngContentSelectors: _c1, decls: 21, vars: 10, consts: [["fixed", ""], ["class", "menu-sidebar", "tag", "menu-sidebar", "responsive", "", "start", "", 3, "stateChange", 4, "ngIf"], [1, "pt-0"], ["class", "sidebar-backdrop", 3, "show", "click", 4, "ngIf"], [1, "skr-page-bar"], [3, "separator"], [4, "xngBreadcrumbItem"], ["separator", ""], [1, "skr-page-bar__trailing"], ["type", "button", "class", "skr-page-bar__tip-dock", 3, "click", 4, "ngIf"], [1, "skr-page-bar__date", "d-none", "d-md-flex"], ["icon", "calendar-outline", 1, "skr-page-bar__date-icon"], ["tag", "menu-sidebar", "responsive", "", "start", "", 1, "menu-sidebar", 3, "stateChange"], [1, "sidebar-backdrop", 3, "click"], ["class", "skr-page-bar__icon", 3, "icon", 4, "ngIf"], [4, "ngIf"], [1, "skr-page-bar__icon", 3, "icon"], [1, "skr-page-bar__label"], ["icon", "chevron-right-outline", 1, "skr-page-bar__sep"], ["type", "button", 1, "skr-page-bar__tip-dock", 3, "click"], ["src", "assets/images/tips/tahukah-kamu.png", "alt", "", "width", "36", "height", "36", 1, "skr-page-bar__tip-dock-img"]], template: function OneColumnLayoutComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵprojectionDef"](_c0);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "nb-layout");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "nb-layout-header", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](2, "skr-header");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](3, OneColumnLayoutComponent_nb_sidebar_3_Template, 2, 0, "nb-sidebar", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](4, "nb-layout-column", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](5, OneColumnLayoutComponent_div_5_Template, 1, 2, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](6, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](7, "xng-breadcrumb", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](8, OneColumnLayoutComponent_ng_container_8_Template, 3, 2, "ng-container", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](9, OneColumnLayoutComponent_ng_template_9_Template, 1, 0, "ng-template", null, 7, _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplateRefExtractor"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](11, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](12, OneColumnLayoutComponent_button_12_Template, 3, 3, "button", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](13, "div", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](14, "nb-icon", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](15, "span");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](16);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](17, "date");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵprojection"](18);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](19, "nb-layout-footer", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](20, "skr-footer");
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    } if (rf & 2) {
        const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵreference"](10);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", !ctx.hideSidebar);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", !ctx.hideSidebar);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("separator", _r3);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.tipDocked);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind4"](17, 5, ctx.now, "fullDate", "", ctx.lang));
    } }, directives: [_nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbLayoutComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbLayoutHeaderComponent, _components_header_header_component__WEBPACK_IMPORTED_MODULE_2__.HeaderComponent, _angular_common__WEBPACK_IMPORTED_MODULE_12__.NgIf, _nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbLayoutColumnComponent, xng_breadcrumb__WEBPACK_IMPORTED_MODULE_11__.BreadcrumbComponent, xng_breadcrumb__WEBPACK_IMPORTED_MODULE_11__.BreadcrumbItemDirective, _nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbIconComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbLayoutFooterComponent, _components_footer_footer_component__WEBPACK_IMPORTED_MODULE_3__.FooterComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_9__.NbSidebarComponent], pipes: [_angular_common__WEBPACK_IMPORTED_MODULE_12__.DatePipe, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_8__.TranslatePipe], styles: ["@charset \"UTF-8\";\n@import url(\"https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap\");\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n.nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%] {\n  margin: 0;\n  border-radius: 0.75rem;\n  overflow: visible;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  border-radius: 0.75rem;\n  transition: background-color 0.18s ease;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover, .nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .menu-item.active[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  transform: none;\n}\nbody[_ngcontent-%COMP%], nb-layout[_ngcontent-%COMP%], .menu-sidebar[_ngcontent-%COMP%], .nb-theme-default[_ngcontent-%COMP%] {\n  font-family: \"Inter\", sans-serif !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-layout[_ngcontent-%COMP%] {\n  padding-top: 0 !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-layout-header[_ngcontent-%COMP%], .nb-theme-default[_ngcontent-%COMP%]   nb-layout-header.fixed[_ngcontent-%COMP%] {\n  top: 0 !important;\n  backdrop-filter: blur(10px) saturate(140%) !important;\n  -webkit-backdrop-filter: blur(10px) saturate(140%) !important;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.9) !important;\n  overflow: visible !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-layout-header[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%] {\n  padding-top: 0 !important;\n  padding-bottom: 0 !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%], .nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .main-container[_ngcontent-%COMP%], .nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .main-container.main-container-fixed[_ngcontent-%COMP%] {\n  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   nb-menu[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   .menu-title[_ngcontent-%COMP%], .nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   nb-menu[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  transition: opacity 0.2s ease !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-layout-footer[_ngcontent-%COMP%] {\n  height: 3rem !important;\n  display: flex !important;\n  align-items: center !important;\n  backdrop-filter: blur(10px) saturate(140%) !important;\n  -webkit-backdrop-filter: blur(10px) saturate(140%) !important;\n  border-top: 1px solid rgba(255, 255, 255, 0.9) !important;\n  background: #ffffff !important;\n  box-shadow: 0 -2px 12px rgba(14, 51, 71, 0.06) !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   .glass-pill-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  box-sizing: border-box;\n  min-height: 30px;\n  padding: 5px 14px;\n  border-radius: 18px;\n  border: 1.5px solid rgba(153, 197, 230, 0.9);\n  background: rgba(255, 255, 255, 0.72);\n  color: #0e3347;\n  font-family: var(--font-family-primary);\n  font-size: 12px;\n  font-weight: var(--font-weight-medium);\n  text-decoration: none;\n  white-space: nowrap;\n  cursor: pointer;\n  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.95) inset, 0 1px 5px rgba(0, 0, 0, 0.06);\n  transition: all 0.22s ease;\n}\n.nb-theme-default[_ngcontent-%COMP%]   .glass-pill-btn[_ngcontent-%COMP%]:hover {\n  border-color: rgba(26, 152, 208, 0.5);\n  background: rgba(255, 255, 255, 0.88);\n  color: #1a98d0;\n  backdrop-filter: blur(18px) saturate(180%);\n  -webkit-backdrop-filter: blur(18px) saturate(180%);\n  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.95) inset, 0 0 0 1px rgba(255, 255, 255, 0.4) inset, 0 6px 24px rgba(14, 51, 71, 0.16), 0 2px 8px rgba(0, 0, 0, 0.06);\n  transform: translateY(-2px) scale(1.03);\n}\n.nb-theme-default[_ngcontent-%COMP%]   .glass-pill-btn[_ngcontent-%COMP%]:active {\n  transform: scale(0.97);\n}\n.nb-theme-default[_ngcontent-%COMP%]   .glass-pill-btn[_ngcontent-%COMP%]:focus {\n  outline: none;\n}\n\n\n  nb-layout-header.fixed {\n  position: fixed !important;\n  top: 0 !important;\n  left: 0 !important;\n  right: 0 !important;\n  z-index: 1050 !important;\n}\n  nb-layout-header.fixed nav {\n  padding-top: 0 !important;\n  padding-bottom: 0 !important;\n  min-height: 4.5rem;\n  height: 4.5rem;\n  display: flex !important;\n  align-items: center !important;\n  box-sizing: border-box;\n}\n\n  nb-layout.window-mode {\n  padding-top: 0 !important;\n}\n  nb-layout.window-mode nb-layout-header.fixed {\n  top: 0 !important;\n}\n  nb-layout-footer.fixed {\n  position: fixed !important;\n  bottom: 0 !important;\n  left: 0 !important;\n  right: 0 !important;\n  width: 100% !important;\n  z-index: 1050 !important;\n}\n  nb-layout-footer.fixed > nav {\n  width: 100% !important;\n  max-width: 100% !important;\n  justify-content: stretch !important;\n  border-top: none !important;\n}\n\n  nb-layout-column {\n  padding-bottom: 3rem !important;\n}\n\n  .menu-sidebar .scrollable {\n  padding-top: 0;\n  padding-bottom: calc(3rem + 1rem) !important;\n}\n  .menu-sidebar nb-menu {\n  display: block;\n  padding-bottom: calc(3rem + 1rem) !important;\n}\n  nb-sidebar.compacted .scrollable {\n  padding-left: 0 !important;\n  padding-right: 0 !important;\n  padding-bottom: calc(3rem + 1.5rem) !important;\n}\n  nb-sidebar.compacted nb-menu {\n  padding-bottom: calc(3rem + 1.5rem) !important;\n}\n  nb-sidebar.compacted ul.menu-items {\n  width: 100% !important;\n  padding: 0 !important;\n  margin: 0 !important;\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n}\nnb-select[_ngcontent-%COMP%]     .select-button {\n  min-width: 50px;\n}\n\n  nb-sidebar.menu-sidebar {\n  \n}\n  nb-sidebar.menu-sidebar .main-container {\n  position: relative;\n  background: #25448f !important;\n  width: 19.5rem !important;\n  border-right: 1px solid rgba(255, 255, 255, 0.08);\n}\n  nb-sidebar.menu-sidebar .main-container::after {\n  content: \"\";\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  height: 3rem;\n  background: #f7f9fc !important;\n  z-index: 1;\n  pointer-events: none;\n}\n  nb-sidebar.menu-sidebar   nb-menu {\n  position: relative;\n  z-index: 2;\n}\n  nb-sidebar.menu-sidebar   .menu-item.active a,   nb-sidebar.menu-sidebar   .menu-item a.active {\n  border-left: none !important;\n}\n  nb-sidebar.menu-sidebar   .menu-item.active::before {\n  display: none !important;\n  content: none !important;\n}\n  nb-sidebar.menu-sidebar   .menu-item.active {\n  border-left: none !important;\n  box-shadow: none !important;\n}\n  nb-sidebar.menu-sidebar .scrollable {\n  scrollbar-width: none !important;\n  -ms-overflow-style: none !important;\n}\n  nb-sidebar.menu-sidebar .scrollable::-webkit-scrollbar {\n  display: none !important;\n  width: 0 !important;\n  height: 0 !important;\n}\n\n@media (max-width: 767.98px) {\n    nb-layout-header.fixed {\n    position: fixed !important;\n    top: 0 !important;\n    left: 0 !important;\n    right: 0 !important;\n    z-index: 1050 !important;\n  }\n\n    nb-layout-footer.fixed {\n    position: fixed !important;\n    bottom: 0 !important;\n    left: 0 !important;\n    right: 0 !important;\n    z-index: 1050 !important;\n  }\n\n    nb-layout-column {\n    position: fixed !important;\n    top: 0 !important;\n    left: 0 !important;\n    right: 0 !important;\n    bottom: 0 !important;\n    width: 100vw !important;\n    max-width: 100vw !important;\n    margin: 0 !important;\n    padding-left: 0 !important;\n    padding-right: 0 !important;\n    z-index: 1 !important;\n    overflow-y: auto !important;\n    overflow-x: hidden !important;\n    transform: none !important;\n  }\n\n    nb-layout .layout-container {\n    margin-left: 0 !important;\n    padding-left: 0 !important;\n    transform: none !important;\n  }\n\n    nb-sidebar.menu-sidebar {\n    position: fixed !important;\n    top: 0 !important;\n    left: 0 !important;\n    width: 19.5rem !important;\n    min-width: 18rem !important;\n    max-width: 85vw !important;\n    height: 100vh !important;\n    min-height: 100vh !important;\n    margin: 0 !important;\n    z-index: 1041 !important;\n    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;\n    transform: translate3d(-100%, 0, 0) !important;\n    \n    \n  }\n    nb-sidebar.menu-sidebar .main-container {\n    width: 100% !important;\n    min-width: 100% !important;\n    max-width: 100% !important;\n    height: 100vh !important;\n    min-height: 100vh !important;\n    margin: 0 !important;\n  }\n    nb-sidebar.menu-sidebar:not(.show):not(.expanded) {\n    transform: translate3d(-100%, 0, 0) !important;\n    visibility: hidden !important;\n  }\n    nb-sidebar.menu-sidebar.show,   nb-sidebar.menu-sidebar.expanded {\n    transform: translate3d(0, 0, 0) !important;\n    visibility: visible !important;\n    box-shadow: 2px 0 16px rgba(0, 0, 0, 0.25) !important;\n  }\n\n  .sidebar-backdrop[_ngcontent-%COMP%] {\n    display: none;\n  }\n\n  .sidebar-backdrop.show[_ngcontent-%COMP%] {\n    display: block !important;\n    position: fixed !important;\n    top: 0 !important;\n    left: 0 !important;\n    right: 0 !important;\n    bottom: 0 !important;\n    width: 100vw !important;\n    height: 100vh !important;\n    background: rgba(0, 0, 0, 0.5) !important;\n    z-index: 1039 !important;\n  }\n}\n\n  nb-sidebar.menu-sidebar {\n  \n  \n  \n}\n  nb-sidebar.menu-sidebar   ul.menu-items {\n  padding: 12px 14px 18px !important;\n}\n  nb-sidebar.menu-sidebar   .menu-item > a {\n  position: relative !important;\n  display: flex !important;\n  flex-direction: row !important;\n  align-items: center !important;\n  justify-content: flex-start !important;\n  grid-gap: 16px !important;\n  gap: 16px !important;\n  color: #fff !important;\n  font-family: var(--font-family-primary) !important;\n  font-size: 16px !important;\n  line-height: 1.3 !important;\n  font-weight: 500 !important;\n  border-radius: 12px !important;\n  margin: 5px 0 !important;\n  padding: 13px 14px 13px 16px !important;\n  letter-spacing: 0.01em;\n  min-height: 52px !important;\n  box-sizing: border-box !important;\n  transform: none !important;\n}\n  nb-sidebar.menu-sidebar   .menu-item > a nb-icon:not(.expand-state) {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  color: #fff !important;\n  margin: 0 !important;\n  font-size: 24px !important;\n  width: 26px !important;\n  height: 26px !important;\n  min-width: 26px !important;\n  flex: 0 0 26px !important;\n  line-height: 1 !important;\n}\n  nb-sidebar.menu-sidebar   .menu-item > a nb-icon:not(.expand-state) svg {\n  width: 24px !important;\n  height: 24px !important;\n}\n  nb-sidebar.menu-sidebar   .menu-item > a .menu-title {\n  display: inline-block !important;\n  flex: 1 1 auto !important;\n  min-width: 0 !important;\n  opacity: 1 !important;\n  visibility: visible !important;\n  white-space: nowrap !important;\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  color: inherit !important;\n  font-size: inherit !important;\n  font-weight: inherit !important;\n  line-height: inherit !important;\n}\n  nb-sidebar.menu-sidebar   .menu-item > a .expand-state,   nb-sidebar.menu-sidebar   .menu-item > a nb-icon.expand-state {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  margin-left: auto !important;\n  margin-right: 0 !important;\n  opacity: 0.75 !important;\n  font-size: 18px !important;\n  width: 18px !important;\n  height: 18px !important;\n  min-width: 18px !important;\n  flex: 0 0 18px !important;\n  transition: transform 0.22s ease, opacity 0.2s ease !important;\n  transform: rotate(-90deg) !important;\n}\n  nb-sidebar.menu-sidebar   .menu-item.expanded > a .expand-state,   nb-sidebar.menu-sidebar   .menu-item.expanded > a nb-icon.expand-state {\n  opacity: 1 !important;\n  transform: rotate(0deg) !important;\n}\n  nb-sidebar.menu-sidebar   .menu-item > a:hover {\n  background: rgba(255, 255, 255, 0.14) !important;\n  color: #fff !important;\n  transform: none !important;\n}\n  nb-sidebar.menu-sidebar   .menu-item > a:hover nb-icon:not(.expand-state) {\n  color: #fff !important;\n}\n  nb-sidebar.menu-sidebar   .menu-item > a:hover .expand-state {\n  opacity: 1 !important;\n}\n  nb-sidebar.menu-sidebar   .menu-item.active > a,   nb-sidebar.menu-sidebar   .menu-item > a.active {\n  background: linear-gradient(90deg, rgba(26, 152, 208, 0.5) 0%, rgba(255, 255, 255, 0.16) 100%) !important;\n  color: #fff !important;\n  font-weight: 600 !important;\n  border-radius: 12px !important;\n  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1) !important;\n  transform: none !important;\n}\n  nb-sidebar.menu-sidebar   .menu-item.active > a::before,   nb-sidebar.menu-sidebar   .menu-item > a.active::before {\n  content: \"\" !important;\n  display: block !important;\n  position: absolute !important;\n  left: 0 !important;\n  top: 10px !important;\n  bottom: 10px !important;\n  width: 3px !important;\n  border-radius: 0 3px 3px 0 !important;\n  background: #1a98d0 !important;\n}\n  nb-sidebar.menu-sidebar   .menu-item.active > a nb-icon:not(.expand-state),   nb-sidebar.menu-sidebar   .menu-item > a.active nb-icon:not(.expand-state) {\n  color: #fff !important;\n}\n\n  nb-sidebar.menu-sidebar   .menu-item > .menu-items {\n  margin: 0 !important;\n  padding: 0 !important;\n  border-left: none !important;\n}\n  nb-sidebar.menu-sidebar   .menu-item.expanded > .menu-items {\n  margin: 2px 0 8px 22px !important;\n  padding: 2px 0 2px 12px !important;\n  border-left: 1px solid rgba(255, 255, 255, 0.14) !important;\n}\n  nb-sidebar.menu-sidebar   .menu-item > .menu-items > .menu-item > a {\n  position: relative !important;\n  display: flex !important;\n  flex-direction: row !important;\n  align-items: center !important;\n  grid-gap: 12px !important;\n  gap: 12px !important;\n  color: rgba(255, 255, 255, 0.86) !important;\n  font-family: var(--font-family-primary) !important;\n  font-size: 14px !important;\n  font-weight: 500 !important;\n  border-radius: 10px !important;\n  margin: 2px 0 !important;\n  padding: 10px 12px !important;\n  min-height: 42px !important;\n  transform: none !important;\n}\n  nb-sidebar.menu-sidebar   .menu-item > .menu-items > .menu-item > a nb-icon {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  font-size: 18px !important;\n  width: 20px !important;\n  height: 20px !important;\n  min-width: 20px !important;\n  flex: 0 0 20px !important;\n  margin: 0 !important;\n  color: rgba(255, 255, 255, 0.82) !important;\n}\n  nb-sidebar.menu-sidebar   .menu-item > .menu-items > .menu-item > a nb-icon svg {\n  width: 18px !important;\n  height: 18px !important;\n}\n  nb-sidebar.menu-sidebar   .menu-item > .menu-items > .menu-item > a .menu-title {\n  display: inline-block !important;\n  flex: 1 1 auto !important;\n  opacity: 1 !important;\n  visibility: visible !important;\n  white-space: nowrap !important;\n}\n  nb-sidebar.menu-sidebar   .menu-item > .menu-items > .menu-item > a:hover {\n  background: rgba(255, 255, 255, 0.12) !important;\n  color: #fff !important;\n  transform: none !important;\n}\n  nb-sidebar.menu-sidebar   .menu-item > .menu-items > .menu-item.active > a,   nb-sidebar.menu-sidebar   .menu-item > .menu-items > .menu-item > a.active {\n  background: linear-gradient(90deg, rgba(26, 152, 208, 0.42) 0%, rgba(255, 255, 255, 0.12) 100%) !important;\n  color: #fff !important;\n  font-weight: 600 !important;\n  border-radius: 10px !important;\n  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08) !important;\n  transform: none !important;\n}\n  nb-sidebar.menu-sidebar   .menu-item > .menu-items > .menu-item.active > a nb-icon,   nb-sidebar.menu-sidebar   .menu-item > .menu-items > .menu-item > a.active nb-icon {\n  color: #fff !important;\n}\n\n  nb-sidebar.menu-sidebar {\n  \n  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1), min-width 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;\n}\n  nb-sidebar.menu-sidebar ul,   nb-sidebar.menu-sidebar li,   nb-sidebar.menu-sidebar .menu-items,   nb-sidebar.menu-sidebar .menu-item {\n  list-style: none !important;\n  list-style-type: none !important;\n}\n  nb-sidebar.menu-sidebar .main-container {\n  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1), min-width 0.3s cubic-bezier(0.4, 0, 0.2, 1), margin-right 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;\n  overflow: hidden !important;\n}\n  nb-sidebar.menu-sidebar   .menu-item a span,   nb-sidebar.menu-sidebar   .menu-item a .menu-title,   nb-sidebar.menu-sidebar   .menu-item nb-icon + span {\n  transition: opacity 0.2s ease, transform 0.2s ease, max-width 0.2s ease !important;\n  opacity: 1;\n  white-space: nowrap;\n}\n  nb-sidebar.menu-sidebar   .menu-item nb-icon {\n  transition: margin 0.2s ease !important;\n  flex-shrink: 0;\n}\n  nb-sidebar.menu-sidebar   .menu-item a {\n  transition: background 0.22s ease, transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), margin 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;\n}\n\n  nb-sidebar.menu-sidebar.compacted {\n  width: 4.75rem !important;\n  min-width: 4.75rem !important;\n  background: transparent !important;\n}\n  nb-sidebar.menu-sidebar.compacted .main-container {\n  width: 4.75rem !important;\n  min-width: 4.75rem !important;\n  margin-right: 0 !important;\n}\n  nb-sidebar.menu-sidebar.compacted   nb-menu {\n  width: 100% !important;\n  margin: 0 !important;\n}\n  nb-sidebar.menu-sidebar.compacted   ul.menu-items {\n  display: flex !important;\n  flex-direction: column !important;\n  align-items: center !important;\n  width: 100% !important;\n  padding: 10px 0 18px !important;\n  margin: 0 !important;\n}\n  nb-sidebar.menu-sidebar.compacted   .menu-item {\n  width: 100% !important;\n  display: flex !important;\n  flex-direction: column !important;\n  align-items: center !important;\n}\n  nb-sidebar.menu-sidebar.compacted   .menu-item > .menu-items {\n  display: none !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  border: 0 !important;\n}\n  nb-sidebar.menu-sidebar.compacted   .menu-item a span,   nb-sidebar.menu-sidebar.compacted   .menu-item a .menu-title,   nb-sidebar.menu-sidebar.compacted   .menu-item > a .menu-title {\n  display: none !important;\n  opacity: 0 !important;\n  width: 0 !important;\n  max-width: 0 !important;\n  min-width: 0 !important;\n  flex: 0 0 0 !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  overflow: hidden !important;\n  pointer-events: none !important;\n  transform: none !important;\n}\n  nb-sidebar.menu-sidebar.compacted   .menu-item > a,   nb-sidebar.menu-sidebar.compacted   .menu-item a {\n  display: flex !important;\n  justify-content: center !important;\n  align-items: center !important;\n  grid-gap: 0 !important;\n  gap: 0 !important;\n  width: 44px !important;\n  height: 44px !important;\n  min-height: 44px !important;\n  padding: 0 !important;\n  margin: 4px auto !important;\n  border-radius: 12px !important;\n  box-sizing: border-box !important;\n}\n  nb-sidebar.menu-sidebar.compacted   .menu-item > a nb-icon:not(.expand-state),   nb-sidebar.menu-sidebar.compacted   .menu-item a nb-icon:not(.expand-state) {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  margin: 0 !important;\n  font-size: 22px !important;\n  width: 24px !important;\n  height: 24px !important;\n  min-width: 24px !important;\n  flex: 0 0 24px !important;\n}\n  nb-sidebar.menu-sidebar.compacted   .menu-item > a nb-icon:not(.expand-state) svg,   nb-sidebar.menu-sidebar.compacted   .menu-item a nb-icon:not(.expand-state) svg {\n  width: 22px !important;\n  height: 22px !important;\n}\n  nb-sidebar.menu-sidebar.compacted   .menu-item .expand-state,   nb-sidebar.menu-sidebar.compacted   .menu-item nb-icon.expand-state,   nb-sidebar.menu-sidebar.compacted   .menu-item > a .expand-state,   nb-sidebar.menu-sidebar.compacted   .menu-item > a nb-icon.expand-state,   nb-sidebar.menu-sidebar.compacted   .menu-item.expanded > a .expand-state,   nb-sidebar.menu-sidebar.compacted   .menu-item.expanded > a nb-icon.expand-state,   nb-sidebar.menu-sidebar.compacted   .menu-item.active > a .expand-state,   nb-sidebar.menu-sidebar.compacted   .menu-item.active > a nb-icon.expand-state {\n  display: none !important;\n  width: 0 !important;\n  height: 0 !important;\n  min-width: 0 !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  opacity: 0 !important;\n  visibility: hidden !important;\n  pointer-events: none !important;\n  transform: none !important;\n}\n  nb-sidebar.menu-sidebar.compacted   .menu-item a:hover {\n  background: rgba(255, 255, 255, 0.15) !important;\n}\n  nb-sidebar.menu-sidebar.compacted   .menu-item.active > a,   nb-sidebar.menu-sidebar.compacted   .menu-item > a.active {\n  display: flex !important;\n  justify-content: center !important;\n  align-items: center !important;\n  grid-gap: 0 !important;\n  gap: 0 !important;\n  width: 44px !important;\n  height: 44px !important;\n  min-height: 44px !important;\n  padding: 0 !important;\n  margin: 4px auto !important;\n  border-radius: 12px !important;\n  background: rgba(26, 152, 208, 0.45) !important;\n  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12) !important;\n}\n  nb-sidebar.menu-sidebar.compacted   .menu-item.active > a::before,   nb-sidebar.menu-sidebar.compacted   .menu-item > a.active::before {\n  display: none !important;\n  content: none !important;\n}\n  nb-sidebar.menu-sidebar.compacted   .menu-item.active > a nb-icon:not(.expand-state),   nb-sidebar.menu-sidebar.compacted   .menu-item > a.active nb-icon:not(.expand-state) {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  margin: 0 !important;\n  font-size: 22px !important;\n  width: 24px !important;\n  height: 24px !important;\n  min-width: 24px !important;\n  flex: 0 0 24px !important;\n  color: #fff !important;\n}\n  nb-sidebar.menu-sidebar.compacted   .scrollable {\n  padding-left: 0 !important;\n  padding-right: 0 !important;\n  padding-bottom: calc(3rem + 1rem) !important;\n}\n\n#chat-button[_ngcontent-%COMP%] {\n  display: none;\n  position: fixed;\n  width: 60px;\n  height: 60px;\n  bottom: 80px;\n  right: 30px;\n  background-color: var(--primary-color);\n  color: #fff;\n  border-radius: 50px;\n  text-align: center;\n  box-shadow: 2px 2px 3px #999;\n  font-size: var(--text-3xl);\n  cursor: grab;\n  z-index: 1031;\n}\n#chat-button[_ngcontent-%COMP%]:active {\n  cursor: grabbing;\n}\n#chat-button[_ngcontent-%COMP%]:hover {\n  background-color: var(--brand-600);\n}\n#chat-button[_ngcontent-%COMP%]:focus {\n  background-color: var(--brand-700);\n}\n#chat-button[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-top: 15px;\n  cursor: pointer;\n}\n#chat-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  position: fixed;\n  width: 350px;\n  height: 70vh;\n  bottom: 40px;\n  right: 30px;\n  border-radius: 4px;\n  box-shadow: 0 0 3px #999;\n  flex-direction: column;\n  background-color: white;\n  z-index: 1032;\n}\n\n.sidebar-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n}\n.sidebar-spacer[_ngcontent-%COMP%] {\n  height: 50px;\n  flex-shrink: 0;\n}\n.show[_ngcontent-%COMP%] {\n  display: block !important;\n}\n.none[_ngcontent-%COMP%] {\n  display: none !important;\n}\n.item[_ngcontent-%COMP%] {\n  position: absolute;\n}\n\n.skr-page-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  grid-gap: 1rem;\n  gap: 1rem;\n  margin: 0.75rem 0 1rem;\n  padding: 0.75rem 1.125rem;\n  background: #ffffff;\n  border: 1px solid rgba(16, 24, 40, 0.08);\n  border-radius: 0.75rem;\n  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.04);\n}\n.skr-page-bar__crumbs[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  min-width: 0;\n  flex: 1 1 auto;\n}\n  .skr-page-bar {\n  \n}\n  .skr-page-bar .xng-breadcrumb-root {\n  display: flex !important;\n  align-items: center !important;\n  margin: 0 !important;\n}\n  .skr-page-bar .xng-breadcrumb-list {\n  display: flex !important;\n  flex-wrap: wrap !important;\n  align-items: center !important;\n  grid-gap: 0.35rem 0.5rem !important;\n  gap: 0.35rem 0.5rem !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  list-style: none !important;\n}\n  .skr-page-bar .xng-breadcrumb-item {\n  display: inline-flex !important;\n  align-items: center !important;\n  grid-gap: 0.5rem !important;\n  gap: 0.5rem !important;\n}\n  .skr-page-bar .xng-breadcrumb-link,   .skr-page-bar .xng-breadcrumb-link-disabled {\n  display: inline-flex !important;\n  align-items: center !important;\n  grid-gap: 0.65rem !important;\n  gap: 0.65rem !important;\n  text-decoration: none !important;\n  font-family: var(--font-family-primary) !important;\n  font-size: 0.875rem !important;\n  font-weight: 500 !important;\n  line-height: 1.25 !important;\n  color: var(--gray-500, #667085) !important;\n}\n  .skr-page-bar .xng-breadcrumb-item:last-child .xng-breadcrumb-link,   .skr-page-bar .xng-breadcrumb-item:last-child .xng-breadcrumb-link-disabled {\n  color: var(--text-primary, #101828) !important;\n  font-weight: 600 !important;\n  font-size: 0.9375rem !important;\n}\n  .skr-page-bar .skr-page-bar__icon + .skr-page-bar__label {\n  margin-left: 0.35rem !important;\n}\n.skr-page-bar__icon[_ngcontent-%COMP%] {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  font-size: 1.125rem !important;\n  width: 1.25rem !important;\n  height: 1.25rem !important;\n  line-height: 1 !important;\n  color: var(--brand-500, #1a98d0) !important;\n  flex-shrink: 0;\n}\n.skr-page-bar__label[_ngcontent-%COMP%] {\n  display: inline-block;\n  white-space: nowrap;\n  letter-spacing: 0.01em;\n}\n.skr-page-bar__sep[_ngcontent-%COMP%] {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  font-size: 0.875rem !important;\n  width: 1rem !important;\n  height: 1rem !important;\n  line-height: 1 !important;\n  color: var(--gray-400, #98a2b3) !important;\n  margin: 0 0.1rem !important;\n  opacity: 0.85;\n}\n.skr-page-bar__trailing[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  grid-gap: 0.45rem;\n  gap: 0.45rem;\n  flex: 0 0 auto;\n  margin-left: auto;\n}\n.skr-page-bar__tip-dock[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.35rem;\n  height: 2.35rem;\n  padding: 0;\n  border: 1px solid rgba(26, 152, 208, 0.28);\n  border-radius: 999px;\n  background: #ffffff;\n  box-shadow: 0 4px 12px rgba(14, 51, 71, 0.1);\n  cursor: pointer;\n  transition: transform 0.18s ease, box-shadow 0.18s ease;\n  animation: skr-page-bar-tip-dock-in 0.35s ease-out;\n}\n.skr-page-bar__tip-dock[_ngcontent-%COMP%]:hover {\n  transform: translateY(-1px) scale(1.04);\n  box-shadow: 0 6px 16px rgba(26, 152, 208, 0.22);\n}\n.skr-page-bar__tip-dock[_ngcontent-%COMP%]:active {\n  transform: scale(0.96);\n}\n.skr-page-bar__tip-dock-img[_ngcontent-%COMP%] {\n  width: 1.55rem;\n  height: 1.55rem;\n  object-fit: contain;\n  display: block;\n  pointer-events: none;\n}\n@keyframes skr-page-bar-tip-dock-in {\n  from {\n    opacity: 0;\n    transform: scale(0.7);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n.skr-page-bar__date[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  grid-gap: 0.4rem;\n  gap: 0.4rem;\n  flex: 0 0 auto;\n  padding: 0.35rem 0.7rem;\n  border-radius: 999px;\n  background: var(--brand-50, #e6f5fb);\n  color: var(--brand-800, #0e3347);\n  font-family: var(--font-family-primary);\n  font-size: 0.8125rem;\n  font-weight: 500;\n  line-height: 1.2;\n  white-space: nowrap;\n}\n.skr-page-bar__date-icon[_ngcontent-%COMP%] {\n  font-size: 0.95rem !important;\n  width: 0.95rem !important;\n  height: 0.95rem !important;\n  color: var(--brand-500, #1a98d0) !important;\n}"] });


/***/ }),

/***/ 64258:
/*!**********************************************************************!*\
  !*** ./src/app/@theme/layouts/three-columns/three-columns.layout.ts ***!
  \**********************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ThreeColumnsLayoutComponent": function() { return /* binding */ ThreeColumnsLayoutComponent; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _components_header_header_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../components/header/header.component */ 79825);
/* harmony import */ var _components_footer_footer_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../components/footer/footer.component */ 28035);




const _c0 = [[["nb-menu"]], [["router-outlet"]]];
const _c1 = ["nb-menu", "router-outlet"];
class ThreeColumnsLayoutComponent {
}
ThreeColumnsLayoutComponent.ɵfac = function ThreeColumnsLayoutComponent_Factory(t) { return new (t || ThreeColumnsLayoutComponent)(); };
ThreeColumnsLayoutComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({ type: ThreeColumnsLayoutComponent, selectors: [["skr-three-columns-layout"]], ngContentSelectors: _c1, decls: 11, vars: 0, consts: [["fixed", ""], ["tag", "menu-sidebar", "responsive", "", "start", "", 1, "menu-sidebar"], [1, "small"]], template: function ThreeColumnsLayoutComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵprojectionDef"](_c0);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "nb-layout");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "nb-layout-header", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](2, "skr-header");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "nb-sidebar", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵprojection"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](5, "nb-layout-column", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "nb-layout-column");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵprojection"](7, 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](8, "nb-layout-column", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "nb-layout-footer", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](10, "skr-footer");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    } }, directives: [_nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbLayoutComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbLayoutHeaderComponent, _components_header_header_component__WEBPACK_IMPORTED_MODULE_0__.HeaderComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbSidebarComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbLayoutColumnComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbLayoutFooterComponent, _components_footer_footer_component__WEBPACK_IMPORTED_MODULE_1__.FooterComponent], styles: ["@import url(\"https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap\");\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n.nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%] {\n  margin: 0;\n  border-radius: 0.75rem;\n  overflow: visible;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  border-radius: 0.75rem;\n  transition: background-color 0.18s ease;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover, .nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .menu-item.active[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  transform: none;\n}\nbody[_ngcontent-%COMP%], nb-layout[_ngcontent-%COMP%], .menu-sidebar[_ngcontent-%COMP%], .nb-theme-default[_ngcontent-%COMP%] {\n  font-family: \"Inter\", sans-serif !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-layout[_ngcontent-%COMP%] {\n  padding-top: 0 !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-layout-header[_ngcontent-%COMP%], .nb-theme-default[_ngcontent-%COMP%]   nb-layout-header.fixed[_ngcontent-%COMP%] {\n  top: 0 !important;\n  backdrop-filter: blur(10px) saturate(140%) !important;\n  -webkit-backdrop-filter: blur(10px) saturate(140%) !important;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.9) !important;\n  overflow: visible !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-layout-header[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%] {\n  padding-top: 0 !important;\n  padding-bottom: 0 !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%], .nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .main-container[_ngcontent-%COMP%], .nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .main-container.main-container-fixed[_ngcontent-%COMP%] {\n  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   nb-menu[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   .menu-title[_ngcontent-%COMP%], .nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   nb-menu[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  transition: opacity 0.2s ease !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-layout-footer[_ngcontent-%COMP%] {\n  height: 3rem !important;\n  display: flex !important;\n  align-items: center !important;\n  backdrop-filter: blur(10px) saturate(140%) !important;\n  -webkit-backdrop-filter: blur(10px) saturate(140%) !important;\n  border-top: 1px solid rgba(255, 255, 255, 0.9) !important;\n  background: #ffffff !important;\n  box-shadow: 0 -2px 12px rgba(14, 51, 71, 0.06) !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   .glass-pill-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  box-sizing: border-box;\n  min-height: 30px;\n  padding: 5px 14px;\n  border-radius: 18px;\n  border: 1.5px solid rgba(153, 197, 230, 0.9);\n  background: rgba(255, 255, 255, 0.72);\n  color: #0e3347;\n  font-family: var(--font-family-primary);\n  font-size: 12px;\n  font-weight: var(--font-weight-medium);\n  text-decoration: none;\n  white-space: nowrap;\n  cursor: pointer;\n  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.95) inset, 0 1px 5px rgba(0, 0, 0, 0.06);\n  transition: all 0.22s ease;\n}\n.nb-theme-default[_ngcontent-%COMP%]   .glass-pill-btn[_ngcontent-%COMP%]:hover {\n  border-color: rgba(26, 152, 208, 0.5);\n  background: rgba(255, 255, 255, 0.88);\n  color: #1a98d0;\n  backdrop-filter: blur(18px) saturate(180%);\n  -webkit-backdrop-filter: blur(18px) saturate(180%);\n  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.95) inset, 0 0 0 1px rgba(255, 255, 255, 0.4) inset, 0 6px 24px rgba(14, 51, 71, 0.16), 0 2px 8px rgba(0, 0, 0, 0.06);\n  transform: translateY(-2px) scale(1.03);\n}\n.nb-theme-default[_ngcontent-%COMP%]   .glass-pill-btn[_ngcontent-%COMP%]:active {\n  transform: scale(0.97);\n}\n.nb-theme-default[_ngcontent-%COMP%]   .glass-pill-btn[_ngcontent-%COMP%]:focus {\n  outline: none;\n}\n\n\n.nb-theme-default   [_nghost-%COMP%]   .menu-sidebar[_ngcontent-%COMP%]     .scrollable {\n  padding-top: 0;\n}"] });


/***/ }),

/***/ 39424:
/*!******************************************************************!*\
  !*** ./src/app/@theme/layouts/two-columns/two-columns.layout.ts ***!
  \******************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TwoColumnsLayoutComponent": function() { return /* binding */ TwoColumnsLayoutComponent; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _components_header_header_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../components/header/header.component */ 79825);
/* harmony import */ var _components_footer_footer_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../components/footer/footer.component */ 28035);




const _c0 = [[["nb-menu"]], [["router-outlet"]]];
const _c1 = ["nb-menu", "router-outlet"];
class TwoColumnsLayoutComponent {
}
TwoColumnsLayoutComponent.ɵfac = function TwoColumnsLayoutComponent_Factory(t) { return new (t || TwoColumnsLayoutComponent)(); };
TwoColumnsLayoutComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({ type: TwoColumnsLayoutComponent, selectors: [["skr-two-columns-layout"]], ngContentSelectors: _c1, decls: 10, vars: 0, consts: [["fixed", ""], ["tag", "menu-sidebar", "responsive", "", "start", "", 1, "menu-sidebar"], [1, "small"]], template: function TwoColumnsLayoutComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵprojectionDef"](_c0);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "nb-layout");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "nb-layout-header", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](2, "skr-header");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "nb-sidebar", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵprojection"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](5, "nb-layout-column", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "nb-layout-column");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵprojection"](7, 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "nb-layout-footer", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](9, "skr-footer");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    } }, directives: [_nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbLayoutComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbLayoutHeaderComponent, _components_header_header_component__WEBPACK_IMPORTED_MODULE_0__.HeaderComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbSidebarComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbLayoutColumnComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_3__.NbLayoutFooterComponent, _components_footer_footer_component__WEBPACK_IMPORTED_MODULE_1__.FooterComponent], styles: ["@import url(\"https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap\");\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n.nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%] {\n  margin: 0;\n  border-radius: 0.75rem;\n  overflow: visible;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  border-radius: 0.75rem;\n  transition: background-color 0.18s ease;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover, .nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .menu-item.active[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  transform: none;\n}\nbody[_ngcontent-%COMP%], nb-layout[_ngcontent-%COMP%], .menu-sidebar[_ngcontent-%COMP%], .nb-theme-default[_ngcontent-%COMP%] {\n  font-family: \"Inter\", sans-serif !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-layout[_ngcontent-%COMP%] {\n  padding-top: 0 !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-layout-header[_ngcontent-%COMP%], .nb-theme-default[_ngcontent-%COMP%]   nb-layout-header.fixed[_ngcontent-%COMP%] {\n  top: 0 !important;\n  backdrop-filter: blur(10px) saturate(140%) !important;\n  -webkit-backdrop-filter: blur(10px) saturate(140%) !important;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.9) !important;\n  overflow: visible !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-layout-header[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%] {\n  padding-top: 0 !important;\n  padding-bottom: 0 !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%], .nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .main-container[_ngcontent-%COMP%], .nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   .main-container.main-container-fixed[_ngcontent-%COMP%] {\n  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   nb-menu[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   .menu-title[_ngcontent-%COMP%], .nb-theme-default[_ngcontent-%COMP%]   nb-sidebar[_ngcontent-%COMP%]   nb-menu[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  transition: opacity 0.2s ease !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   nb-layout-footer[_ngcontent-%COMP%] {\n  height: 3rem !important;\n  display: flex !important;\n  align-items: center !important;\n  backdrop-filter: blur(10px) saturate(140%) !important;\n  -webkit-backdrop-filter: blur(10px) saturate(140%) !important;\n  border-top: 1px solid rgba(255, 255, 255, 0.9) !important;\n  background: #ffffff !important;\n  box-shadow: 0 -2px 12px rgba(14, 51, 71, 0.06) !important;\n}\n.nb-theme-default[_ngcontent-%COMP%]   .glass-pill-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  box-sizing: border-box;\n  min-height: 30px;\n  padding: 5px 14px;\n  border-radius: 18px;\n  border: 1.5px solid rgba(153, 197, 230, 0.9);\n  background: rgba(255, 255, 255, 0.72);\n  color: #0e3347;\n  font-family: var(--font-family-primary);\n  font-size: 12px;\n  font-weight: var(--font-weight-medium);\n  text-decoration: none;\n  white-space: nowrap;\n  cursor: pointer;\n  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.95) inset, 0 1px 5px rgba(0, 0, 0, 0.06);\n  transition: all 0.22s ease;\n}\n.nb-theme-default[_ngcontent-%COMP%]   .glass-pill-btn[_ngcontent-%COMP%]:hover {\n  border-color: rgba(26, 152, 208, 0.5);\n  background: rgba(255, 255, 255, 0.88);\n  color: #1a98d0;\n  backdrop-filter: blur(18px) saturate(180%);\n  -webkit-backdrop-filter: blur(18px) saturate(180%);\n  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.95) inset, 0 0 0 1px rgba(255, 255, 255, 0.4) inset, 0 6px 24px rgba(14, 51, 71, 0.16), 0 2px 8px rgba(0, 0, 0, 0.06);\n  transform: translateY(-2px) scale(1.03);\n}\n.nb-theme-default[_ngcontent-%COMP%]   .glass-pill-btn[_ngcontent-%COMP%]:active {\n  transform: scale(0.97);\n}\n.nb-theme-default[_ngcontent-%COMP%]   .glass-pill-btn[_ngcontent-%COMP%]:focus {\n  outline: none;\n}\n\n\n.nb-theme-default   [_nghost-%COMP%]   .menu-sidebar[_ngcontent-%COMP%]     .scrollable {\n  padding-top: 0;\n}"] });


/***/ }),

/***/ 53804:
/*!*************************************************!*\
  !*** ./src/app/@theme/pipes/capitalize.pipe.ts ***!
  \*************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CapitalizePipe": function() { return /* binding */ CapitalizePipe; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 42741);

class CapitalizePipe {
    transform(input) {
        return input && input.length
            ? (input.charAt(0).toUpperCase() + input.slice(1).toLowerCase())
            : input;
    }
}
CapitalizePipe.ɵfac = function CapitalizePipe_Factory(t) { return new (t || CapitalizePipe)(); };
CapitalizePipe.ɵpipe = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefinePipe"]({ name: "ngxCapitalize", type: CapitalizePipe, pure: true });


/***/ }),

/***/ 47511:
/*!***************************************!*\
  !*** ./src/app/@theme/pipes/index.ts ***!
  \***************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CapitalizePipe": function() { return /* reexport safe */ _capitalize_pipe__WEBPACK_IMPORTED_MODULE_0__.CapitalizePipe; },
/* harmony export */   "PluralPipe": function() { return /* reexport safe */ _plural_pipe__WEBPACK_IMPORTED_MODULE_1__.PluralPipe; },
/* harmony export */   "RoundPipe": function() { return /* reexport safe */ _round_pipe__WEBPACK_IMPORTED_MODULE_2__.RoundPipe; },
/* harmony export */   "TimingPipe": function() { return /* reexport safe */ _timing_pipe__WEBPACK_IMPORTED_MODULE_3__.TimingPipe; },
/* harmony export */   "NumberWithCommasPipe": function() { return /* reexport safe */ _number_with_commas_pipe__WEBPACK_IMPORTED_MODULE_4__.NumberWithCommasPipe; }
/* harmony export */ });
/* harmony import */ var _capitalize_pipe__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./capitalize.pipe */ 53804);
/* harmony import */ var _plural_pipe__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./plural.pipe */ 63487);
/* harmony import */ var _round_pipe__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./round.pipe */ 67497);
/* harmony import */ var _timing_pipe__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./timing.pipe */ 62797);
/* harmony import */ var _number_with_commas_pipe__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./number-with-commas.pipe */ 55311);







/***/ }),

/***/ 55311:
/*!*********************************************************!*\
  !*** ./src/app/@theme/pipes/number-with-commas.pipe.ts ***!
  \*********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "NumberWithCommasPipe": function() { return /* binding */ NumberWithCommasPipe; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 42741);

class NumberWithCommasPipe {
    transform(input) {
        return new Intl.NumberFormat().format(input);
    }
}
NumberWithCommasPipe.ɵfac = function NumberWithCommasPipe_Factory(t) { return new (t || NumberWithCommasPipe)(); };
NumberWithCommasPipe.ɵpipe = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefinePipe"]({ name: "ngxNumberWithCommas", type: NumberWithCommasPipe, pure: true });


/***/ }),

/***/ 63487:
/*!*********************************************!*\
  !*** ./src/app/@theme/pipes/plural.pipe.ts ***!
  \*********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PluralPipe": function() { return /* binding */ PluralPipe; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 42741);

class PluralPipe {
    transform(input, label, pluralLabel = '') {
        input = input || 0;
        return input === 1
            ? `${input} ${label}`
            : pluralLabel
                ? `${input} ${pluralLabel}`
                : `${input} ${label}s`;
    }
}
PluralPipe.ɵfac = function PluralPipe_Factory(t) { return new (t || PluralPipe)(); };
PluralPipe.ɵpipe = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefinePipe"]({ name: "ngxPlural", type: PluralPipe, pure: true });


/***/ }),

/***/ 67497:
/*!********************************************!*\
  !*** ./src/app/@theme/pipes/round.pipe.ts ***!
  \********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RoundPipe": function() { return /* binding */ RoundPipe; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 42741);

class RoundPipe {
    transform(input) {
        return Math.round(input);
    }
}
RoundPipe.ɵfac = function RoundPipe_Factory(t) { return new (t || RoundPipe)(); };
RoundPipe.ɵpipe = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefinePipe"]({ name: "ngxRound", type: RoundPipe, pure: true });


/***/ }),

/***/ 62797:
/*!*********************************************!*\
  !*** ./src/app/@theme/pipes/timing.pipe.ts ***!
  \*********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TimingPipe": function() { return /* binding */ TimingPipe; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 42741);

class TimingPipe {
    transform(time) {
        if (time) {
            const minutes = Math.floor(time / 60);
            const seconds = Math.floor(time % 60);
            return `${this.initZero(minutes)}${minutes}:${this.initZero(seconds)}${seconds}`;
        }
        return '00:00';
    }
    initZero(time) {
        return time < 10 ? '0' : '';
    }
}
TimingPipe.ɵfac = function TimingPipe_Factory(t) { return new (t || TimingPipe)(); };
TimingPipe.ɵpipe = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefinePipe"]({ name: "timing", type: TimingPipe, pure: true });


/***/ }),

/***/ 1230:
/*!****************************************!*\
  !*** ./src/app/@theme/theme.module.ts ***!
  \****************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ThemeModule": function() { return /* binding */ ThemeModule; }
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var _nebular_eva_icons__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @nebular/eva-icons */ 47684);
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./components */ 92302);
/* harmony import */ var _pipes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./pipes */ 47511);
/* harmony import */ var _layouts__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./layouts */ 35340);
/* harmony import */ var xng_breadcrumb__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! xng-breadcrumb */ 3496);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @ngx-translate/core */ 81633);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/forms */ 93324);
/* harmony import */ var _components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./components/status-loading/status-loading.component */ 43107);
/* harmony import */ var _components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./components/pagination/pagination.component */ 91301);
/* harmony import */ var _directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./directives/sortable-column.directive */ 16410);
/* harmony import */ var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @swimlane/ngx-datatable */ 85297);
/* harmony import */ var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @ng-select/ng-select */ 21499);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _components_notification_notification_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./components/notification/notification.component */ 16335);
/* harmony import */ var _components_message_message_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./components/message/message.component */ 34048);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 42741);


















const NB_MODULES = [
    _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbLayoutModule,
    _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbMenuModule,
    _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbUserModule,
    _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbActionsModule,
    _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbSearchModule,
    _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbSidebarModule,
    _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbContextMenuModule,
    _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbButtonModule,
    _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbSelectModule,
    _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbIconModule,
    _nebular_eva_icons__WEBPACK_IMPORTED_MODULE_9__.NbEvaIconsModule,
];
const COMPONENTS = [
    _components__WEBPACK_IMPORTED_MODULE_0__.HeaderComponent,
    _components__WEBPACK_IMPORTED_MODULE_0__.FooterComponent,
    _components__WEBPACK_IMPORTED_MODULE_0__.SearchInputComponent,
    _layouts__WEBPACK_IMPORTED_MODULE_2__.OneColumnLayoutComponent,
    _layouts__WEBPACK_IMPORTED_MODULE_2__.ThreeColumnsLayoutComponent,
    _layouts__WEBPACK_IMPORTED_MODULE_2__.TwoColumnsLayoutComponent,
    _components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_3__.StatusLoadingComponent,
    _components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_4__.PaginationComponent,
    _directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_5__.SortableColumnDirective,
];
const PIPES = [
    _pipes__WEBPACK_IMPORTED_MODULE_1__.CapitalizePipe,
    _pipes__WEBPACK_IMPORTED_MODULE_1__.PluralPipe,
    _pipes__WEBPACK_IMPORTED_MODULE_1__.RoundPipe,
    _pipes__WEBPACK_IMPORTED_MODULE_1__.TimingPipe,
    _pipes__WEBPACK_IMPORTED_MODULE_1__.NumberWithCommasPipe,
];
class ThemeModule {
    static forRoot() {
        return {
            ngModule: ThemeModule,
            providers: [
                ..._nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbThemeModule.forRoot({
                    name: 'default',
                }).providers,
            ],
        };
    }
}
ThemeModule.ɵfac = function ThemeModule_Factory(t) { return new (t || ThemeModule)(); };
ThemeModule.ɵmod = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineNgModule"]({ type: ThemeModule });
ThemeModule.ɵinj = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineInjector"]({ imports: [[
            _angular_common__WEBPACK_IMPORTED_MODULE_11__.CommonModule,
            ...NB_MODULES,
            xng_breadcrumb__WEBPACK_IMPORTED_MODULE_12__.BreadcrumbModule,
            _ngx_translate_core__WEBPACK_IMPORTED_MODULE_13__.TranslateModule,
            _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbCardModule,
            _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbInputModule,
            _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbFormFieldModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_14__.FormsModule,
            _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbSpinnerModule,
            _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbAlertModule,
            _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.NgxDatatableModule,
            _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_16__.NgSelectModule,
            _angular_router__WEBPACK_IMPORTED_MODULE_17__.RouterModule,
            _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbPopoverModule,
            _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbTabsetModule,
        ], _angular_common__WEBPACK_IMPORTED_MODULE_11__.CommonModule] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵsetNgModuleScope"](ThemeModule, { declarations: [_components__WEBPACK_IMPORTED_MODULE_0__.HeaderComponent,
        _components__WEBPACK_IMPORTED_MODULE_0__.FooterComponent,
        _components__WEBPACK_IMPORTED_MODULE_0__.SearchInputComponent,
        _layouts__WEBPACK_IMPORTED_MODULE_2__.OneColumnLayoutComponent,
        _layouts__WEBPACK_IMPORTED_MODULE_2__.ThreeColumnsLayoutComponent,
        _layouts__WEBPACK_IMPORTED_MODULE_2__.TwoColumnsLayoutComponent,
        _components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_3__.StatusLoadingComponent,
        _components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_4__.PaginationComponent,
        _directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_5__.SortableColumnDirective, _pipes__WEBPACK_IMPORTED_MODULE_1__.CapitalizePipe,
        _pipes__WEBPACK_IMPORTED_MODULE_1__.PluralPipe,
        _pipes__WEBPACK_IMPORTED_MODULE_1__.RoundPipe,
        _pipes__WEBPACK_IMPORTED_MODULE_1__.TimingPipe,
        _pipes__WEBPACK_IMPORTED_MODULE_1__.NumberWithCommasPipe, _components_notification_notification_component__WEBPACK_IMPORTED_MODULE_6__.NotificationComponent,
        _components_message_message_component__WEBPACK_IMPORTED_MODULE_7__.MessageComponent], imports: [_angular_common__WEBPACK_IMPORTED_MODULE_11__.CommonModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbLayoutModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbMenuModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbUserModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbActionsModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbSearchModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbSidebarModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbContextMenuModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbButtonModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbSelectModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbIconModule,
        _nebular_eva_icons__WEBPACK_IMPORTED_MODULE_9__.NbEvaIconsModule, xng_breadcrumb__WEBPACK_IMPORTED_MODULE_12__.BreadcrumbModule,
        _ngx_translate_core__WEBPACK_IMPORTED_MODULE_13__.TranslateModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbCardModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbInputModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbFormFieldModule,
        _angular_forms__WEBPACK_IMPORTED_MODULE_14__.FormsModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbSpinnerModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbAlertModule,
        _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.NgxDatatableModule,
        _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_16__.NgSelectModule,
        _angular_router__WEBPACK_IMPORTED_MODULE_17__.RouterModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbPopoverModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_8__.NbTabsetModule], exports: [_angular_common__WEBPACK_IMPORTED_MODULE_11__.CommonModule, _pipes__WEBPACK_IMPORTED_MODULE_1__.CapitalizePipe,
        _pipes__WEBPACK_IMPORTED_MODULE_1__.PluralPipe,
        _pipes__WEBPACK_IMPORTED_MODULE_1__.RoundPipe,
        _pipes__WEBPACK_IMPORTED_MODULE_1__.TimingPipe,
        _pipes__WEBPACK_IMPORTED_MODULE_1__.NumberWithCommasPipe, _components__WEBPACK_IMPORTED_MODULE_0__.HeaderComponent,
        _components__WEBPACK_IMPORTED_MODULE_0__.FooterComponent,
        _components__WEBPACK_IMPORTED_MODULE_0__.SearchInputComponent,
        _layouts__WEBPACK_IMPORTED_MODULE_2__.OneColumnLayoutComponent,
        _layouts__WEBPACK_IMPORTED_MODULE_2__.ThreeColumnsLayoutComponent,
        _layouts__WEBPACK_IMPORTED_MODULE_2__.TwoColumnsLayoutComponent,
        _components_status_loading_status_loading_component__WEBPACK_IMPORTED_MODULE_3__.StatusLoadingComponent,
        _components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_4__.PaginationComponent,
        _directives_sortable_column_directive__WEBPACK_IMPORTED_MODULE_5__.SortableColumnDirective] }); })();


/***/ }),

/***/ 72425:
/*!*************************************************!*\
  !*** ./src/app/analytics/analytics-identity.ts ***!
  \*************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ANALYTICS_IDENTITY_EVENT": function() { return /* binding */ ANALYTICS_IDENTITY_EVENT; },
/* harmony export */   "notifyAnalyticsIdentityChanged": function() { return /* binding */ notifyAnalyticsIdentityChanged; }
/* harmony export */ });
const ANALYTICS_IDENTITY_EVENT = 'sokrates:analytics-identity';
let notificationPending = false;
/** Notify after storage mutations without coupling auth/storage to Angular routing. */
function notifyAnalyticsIdentityChanged() {
    if (typeof window === 'undefined' || notificationPending) {
        return;
    }
    notificationPending = true;
    Promise.resolve().then(() => {
        notificationPending = false;
        window.dispatchEvent(new Event(ANALYTICS_IDENTITY_EVENT));
    });
}


/***/ }),

/***/ 99388:
/*!*******************************************************!*\
  !*** ./src/app/analytics/google-analytics.service.ts ***!
  \*******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "GoogleAnalyticsService": function() { return /* binding */ GoogleAnalyticsService; }
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 65353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs/operators */ 59917);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs/operators */ 51076);
/* harmony import */ var _environments_analytics__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../environments/analytics */ 86960);
/* harmony import */ var _analytics_identity__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./analytics-identity */ 72425);
/* harmony import */ var _core_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../@core/utils/local-storage.service */ 74216);










/** One browser-only owner for initialization, SPA views, and current identity. */
class GoogleAnalyticsService {
    constructor(router, document, platformId, storage) {
        this.router = router;
        this.document = document;
        this.platformId = platformId;
        this.storage = storage;
        this.started = false;
        this.configured = false;
        this.failed = false;
        this.tagLoaded = false;
        this.destroyed = false;
        this.pendingEvents = 0;
        this.identityRevision = 0;
        this.identityRefresh = Promise.resolve();
        this.identity = { userId: null, tenantUuid: null };
        this.subscription = null;
        this.previousLocation = '';
        this.page = null;
        this.lastNavigationId = null;
        this.refreshListener = () => { void this.refreshIdentity(); };
    }
    start() {
        if (this.started || !(0,_angular_common__WEBPACK_IMPORTED_MODULE_3__.isPlatformBrowser)(this.platformId) || !_environments_analytics__WEBPACK_IMPORTED_MODULE_0__.analytics.enabled) {
            return;
        }
        const win = this.document.defaultView;
        if (!win || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(win.location.hostname) ||
            win.location.hostname.endsWith('.local')) {
            return;
        }
        this.started = true;
        win.addEventListener(_analytics_identity__WEBPACK_IMPORTED_MODULE_1__.ANALYTICS_IDENTITY_EVENT, this.refreshListener);
        win.addEventListener('storage', this.refreshListener);
        this.document.addEventListener('visibilitychange', this.refreshListener);
        this.subscription = this.router.events.subscribe(event => {
            if (event instanceof _angular_router__WEBPACK_IMPORTED_MODULE_4__.NavigationEnd && this.lastNavigationId !== event.id) {
                this.lastNavigationId = event.id;
                this.trackPageView();
            }
        });
        // Covers bootstraps where initial navigation completed before the root component.
        if (this.router.navigated && this.lastNavigationId === null) {
            this.trackPageView();
        }
    }
    /** Only catalogued feature events, with an allowlist of non-content parameters. */
    trackEvent(name, parameters = {}) {
        if (!this.started || this.destroyed || this.failed || !/^feature_(start|step|complete|error)$/.test(name)) {
            return;
        }
        const allowed = ['feature_id', 'workflow_id', 'attempt_id', 'step_id', 'result', 'error_code'];
        const safe = {};
        allowed.forEach(key => {
            const value = parameters[key];
            if ((typeof value === 'string' && /^[a-zA-Z0-9_.:-]{1,100}$/.test(value)) ||
                typeof value === 'boolean' || (typeof value === 'number' && isFinite(value))) {
                safe[key] = value;
            }
        });
        this.sendEvent(name, this.page || this.currentPage(), safe);
    }
    /** Storage adapters notify after auth writes/clears, including same-tab switches. */
    refreshIdentity() {
        if (!this.started || this.destroyed || this.failed) {
            return Promise.resolve();
        }
        const revision = ++this.identityRevision;
        this.identityRefresh = Promise.resolve().then(() => this.readIdentity()).catch(() => ({
            userId: null, tenantUuid: null,
        })).then(identity => {
            if (revision !== this.identityRevision || this.destroyed) {
                return;
            }
            const changed = identity.userId !== this.identity.userId || identity.tenantUuid !== this.identity.tenantUuid;
            this.identity = identity;
            if (changed && this.configured && this.page) {
                this.configure(this.page);
            }
        });
        return this.identityRefresh;
    }
    ngOnDestroy() {
        this.destroyed = true;
        this.identityRevision++;
        if (this.subscription) {
            this.subscription.unsubscribe();
        }
        const win = this.document.defaultView;
        if (win) {
            win.removeEventListener(_analytics_identity__WEBPACK_IMPORTED_MODULE_1__.ANALYTICS_IDENTITY_EVENT, this.refreshListener);
            win.removeEventListener('storage', this.refreshListener);
        }
        this.document.removeEventListener('visibilitychange', this.refreshListener);
    }
    trackPageView() {
        const page = this.currentPage();
        page.referrer = this.previousLocation || page.referrer;
        this.previousLocation = page.location;
        this.page = page;
        this.sendEvent('page_view', page);
    }
    sendEvent(name, page, parameters = {}) {
        if (!this.started || this.destroyed || this.failed || this.pendingEvents >= 50) {
            return;
        }
        this.pendingEvents++;
        this.refreshIdentity().then(() => (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__awaiter)(this, void 0, void 0, function* () {
            // Never send under an old identity while a newer auth write is resolving.
            let latest;
            do {
                latest = this.identityRefresh;
                yield latest;
            } while (latest !== this.identityRefresh);
            if (this.destroyed || this.failed) {
                return;
            }
            if (!this.configured) {
                this.configure(page);
                this.loadTag();
            }
            else if (name === 'page_view') {
                // Also sanitizes the defaults used by automatically collected events.
                this.configure(page);
            }
            this.command('event', name, Object.assign(Object.assign(Object.assign({}, this.context(page)), parameters), { send_to: _environments_analytics__WEBPACK_IMPORTED_MODULE_0__.analytics.measurementId }));
        })).catch(() => {
            // Analytics must never interrupt navigation or authentication.
        }).then(() => { this.pendingEvents--; });
    }
    configure(page) {
        this.command('config', _environments_analytics__WEBPACK_IMPORTED_MODULE_0__.analytics.measurementId, Object.assign(Object.assign(Object.assign({}, this.context(page)), { send_page_view: false, user_id: this.identity.userId, user_properties: { tenant_uuid: this.identity.tenantUuid }, allow_google_signals: false, allow_ad_personalization_signals: false }), (_environments_analytics__WEBPACK_IMPORTED_MODULE_0__.analytics.environment === 'prod' ? {} : { debug_mode: true })));
        this.configured = true;
    }
    context(page) {
        return {
            product_id: _environments_analytics__WEBPACK_IMPORTED_MODULE_0__.analytics.productId,
            app_variant: _environments_analytics__WEBPACK_IMPORTED_MODULE_0__.analytics.appVariant,
            app_environment: _environments_analytics__WEBPACK_IMPORTED_MODULE_0__.analytics.environment,
            tracking_version: '1',
            tenant_uuid: this.identity.tenantUuid,
            page_key: page.path,
            page_path: page.path,
            page_location: page.location,
            page_title: page.title,
            page_referrer: page.referrer,
        };
    }
    command(...args) {
        const win = this.document.defaultView;
        if (!win || win['ga-disable-' + _environments_analytics__WEBPACK_IMPORTED_MODULE_0__.analytics.measurementId]) {
            return;
        }
        try {
            if (typeof win.gtag !== 'function') {
                const canQueue = () => this.tagLoaded || win.google_tag_manager || win.dataLayer.length < 100;
                win.dataLayer = win.dataLayer || [];
                win.gtag = function () {
                    // Bound memory when the remote script is blocked or never finishes loading.
                    if (canQueue()) {
                        // eslint-disable-next-line prefer-rest-params -- Preserve the documented gtag arguments-object queue format.
                        win.dataLayer.push(arguments);
                    }
                };
                win.gtag('js', new Date());
            }
            win.gtag(...args);
        }
        catch (_) { /* Existing third-party tracking cannot break the app. */ }
    }
    loadTag() {
        const id = 'sokrates-ga4';
        if (this.document.getElementById(id)) {
            return;
        }
        // Reuse a host-owned gtag loader, but configure only this product's destination.
        if (this.document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
            return;
        }
        const script = this.document.createElement('script');
        script.id = id;
        script.async = true;
        script.src = 'https://www.googletagmanager.com/gtag/js?id=' + _environments_analytics__WEBPACK_IMPORTED_MODULE_0__.analytics.measurementId;
        script.onload = () => { this.tagLoaded = true; };
        script.onerror = () => { this.failed = true; };
        this.document.head.appendChild(script);
    }
    currentPage() {
        const win = this.document.defaultView;
        const segments = [];
        let route = this.router.routerState.snapshot.root;
        while (route) {
            if (route.routeConfig) {
                // Route templates preserve static menu names while replacing dynamic IDs,
                // names, tokens, matrix params, and unmatched URL content.
                const template = route.routeConfig.path;
                segments.push(template === '**' || template === undefined ? ':unmatched' : template);
            }
            route = route.children.find(child => child.outlet === 'primary') || null;
        }
        const base = new URL(this.document.baseURI).pathname.replace(/\/$/, '');
        const path = (base + '/' + segments.filter(Boolean).join('/')).replace(/\/{2,}/g, '/');
        let referrer = '';
        try {
            // Initial external attribution retains the origin, without potentially private paths.
            referrer = this.document.referrer ? new URL(this.document.referrer).origin + '/' : '';
        }
        catch (_) { /* Malformed referrers are omitted. */ }
        return {
            path,
            location: (win ? win.location.origin : '') + path,
            title: _environments_analytics__WEBPACK_IMPORTED_MODULE_0__.analytics.productId + ' | ' + path,
            referrer,
        };
    }
    normalizeIdentity(user, tenant = null) {
        const safeId = (value) => typeof value === 'string' &&
            /^[a-zA-Z0-9_-]{8,100}$/.test(value) ? value : null;
        return {
            // Numeric tenant-local user_id values are deliberately not global user IDs.
            userId: safeId(user && (user.sokrates_user_uuid || user.user_uuid || user.uuid)),
            tenantUuid: safeId(user && user.tenant_uuid) || safeId(tenant),
        };
    }
    readIdentity() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__awaiter)(this, void 0, void 0, function* () {
            const user = yield this.storage.getItem('auth.user').pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.take)(1), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.timeout)(1000)).toPromise();
            return this.normalizeIdentity(user);
        });
    }
}
GoogleAnalyticsService.ɵfac = function GoogleAnalyticsService_Factory(t) { return new (t || GoogleAnalyticsService)(_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_4__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵinject"](_angular_common__WEBPACK_IMPORTED_MODULE_3__.DOCUMENT), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵinject"](_angular_core__WEBPACK_IMPORTED_MODULE_8__.PLATFORM_ID), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵinject"](_core_utils_local_storage_service__WEBPACK_IMPORTED_MODULE_2__.LocalStorageService)); };
GoogleAnalyticsService.ɵprov = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineInjectable"]({ token: GoogleAnalyticsService, factory: GoogleAnalyticsService.ɵfac, providedIn: 'root' });


/***/ }),

/***/ 70809:
/*!***************************************!*\
  !*** ./src/app/app-routing.module.ts ***!
  \***************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "routes": function() { return /* binding */ routes; },
/* harmony export */   "AppRoutingModule": function() { return /* binding */ AppRoutingModule; }
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _inactive_tenant_inactive_tenant_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./inactive-tenant/inactive-tenant.component */ 24294);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 42741);




const routes = [
    {
        path: 'pages',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_core_api_admission_service_ts-src_app_core_guards_auth_guard_ts"), __webpack_require__.e("src_app_pages_pages_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/pages.module */ 59525))
            .then(m => m.PagesModule),
    },
    {
        path: 'auth',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_core_api_academic_service_ts-src_app_theme_components_select-options_school-l-b17358"), __webpack_require__.e("default-src_app_core_api_admission_service_ts-src_app_core_guards_auth_guard_ts"), __webpack_require__.e("default-src_app_core_components_select-batch-authless_select-batch-authless_module_ts-src_app-087202"), __webpack_require__.e("src_app_auth_auth_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./auth/auth.module */ 71661))
            .then(m => m.AuthModule),
    },
    {
        path: 'inactive-tenant',
        component: _inactive_tenant_inactive_tenant_component__WEBPACK_IMPORTED_MODULE_0__.InactiveTenantComponent,
    },
    { path: '', redirectTo: 'pages', pathMatch: 'full' },
    { path: '**', redirectTo: 'pages' },
];
const config = {
    useHash: false,
    // Prevent Angular from scrolling the window on every menu/route change —
    // that yank makes the fixed Nebular header look like it "auto-scrolls".
    scrollPositionRestoration: 'disabled',
    anchorScrolling: 'disabled',
};
class AppRoutingModule {
}
AppRoutingModule.ɵfac = function AppRoutingModule_Factory(t) { return new (t || AppRoutingModule)(); };
AppRoutingModule.ɵmod = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({ type: AppRoutingModule });
AppRoutingModule.ɵinj = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({ imports: [[_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forRoot(routes, config)], _angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](AppRoutingModule, { imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule], exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule] }); })();


/***/ }),

/***/ 20721:
/*!**********************************!*\
  !*** ./src/app/app.component.ts ***!
  \**********************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AppComponent": function() { return /* binding */ AppComponent; }
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 16274);
/* harmony import */ var _angular_common_locales_id__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common/locales/id */ 41545);
/* harmony import */ var _angular_common_locales_id__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_angular_common_locales_id__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _angular_common_locales_en__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/locales/en */ 79490);
/* harmony import */ var _angular_common_locales_en__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_angular_common_locales_en__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _analytics_google_analytics_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./analytics/google-analytics.service */ 99388);
/* harmony import */ var _core_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./@core/utils */ 28801);
/* harmony import */ var _core_utils_config_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./@core/utils/config.service */ 95698);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/router */ 29535);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ngx-translate/core */ 81633);
/* harmony import */ var _core_api_auth_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./@core/api/auth.service */ 20586);
/* harmony import */ var _core_components_updater_updater_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./@core/components/updater/updater.component */ 25794);











class AppComponent {
    constructor(ga, analytics, seoService, configService, route, router, translate, authService, document) {
        this.ga = ga;
        this.analytics = analytics;
        this.seoService = seoService;
        this.configService = configService;
        this.route = route;
        this.router = router;
        this.translate = translate;
        this.authService = authService;
        this.document = document;
        this.ga.start();
        this.translate.addLangs(['id']);
        this.translate.addLangs(['en']);
        // this.translate.setDefaultLang('id');
        this.authService.getLanguage().subscribe((res) => {
            this.translate.use(res);
        });
        this.supportWidget();
    }
    ngOnInit() {
        (0,_angular_common__WEBPACK_IMPORTED_MODULE_7__.registerLocaleData)((_angular_common_locales_en__WEBPACK_IMPORTED_MODULE_1___default()), 'en');
        (0,_angular_common__WEBPACK_IMPORTED_MODULE_7__.registerLocaleData)((_angular_common_locales_id__WEBPACK_IMPORTED_MODULE_0___default()), 'id');
        this.configService.initTheme();
        // this.configService.initConfig();
        this.analytics.trackPageViews();
        this.seoService.trackCanonicalChanges();
    }
    supportWidget() {
        const src = this.configService.getConfig('support.src');
        if (!src) {
            return;
        }
        const script = this.document.createElement('script');
        script.async = true;
        script.src = src;
        script.setAttribute('data-jwt-key', this.configService.getConfig('support.jwtKey'));
        script.setAttribute('data-product', this.configService.getConfig('support.product'));
        script.setAttribute('data-api-url', this.configService.getConfig('support.apiUrl'));
        script.setAttribute('data-ws-url', this.configService.getConfig('support.wsUrl'));
        script.setAttribute('data-required-task', this.configService.getConfig('support.requiredTask'));
        script.onerror = () => {
            console.warn('Sokrates Support Widget failed to load.');
        };
        this.document.head.appendChild(script);
    }
}
AppComponent.ɵfac = function AppComponent_Factory(t) { return new (t || AppComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_analytics_google_analytics_service__WEBPACK_IMPORTED_MODULE_2__.GoogleAnalyticsService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_core_utils__WEBPACK_IMPORTED_MODULE_3__.AnalyticsService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_core_utils__WEBPACK_IMPORTED_MODULE_3__.SeoService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_core_utils_config_service__WEBPACK_IMPORTED_MODULE_4__.ConfigService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_9__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_9__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_10__.TranslateService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_core_api_auth_service__WEBPACK_IMPORTED_MODULE_5__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_common__WEBPACK_IMPORTED_MODULE_7__.DOCUMENT)); };
AppComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineComponent"]({ type: AppComponent, selectors: [["skr-app"]], decls: 2, vars: 0, template: function AppComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](0, "router-outlet");
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](1, "skr-app-updater");
    } }, directives: [_angular_router__WEBPACK_IMPORTED_MODULE_9__.RouterOutlet, _core_components_updater_updater_component__WEBPACK_IMPORTED_MODULE_6__.NewVersionCheckerComponent], encapsulation: 2, changeDetection: 0 });


/***/ }),

/***/ 50023:
/*!*******************************!*\
  !*** ./src/app/app.module.ts ***!
  \*******************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "createTranslateLoader": function() { return /* binding */ createTranslateLoader; },
/* harmony export */   "AppModule": function() { return /* binding */ AppModule; }
/* harmony export */ });
/* harmony import */ var _nebular_date_fns__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @nebular/date-fns */ 57118);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/platform-browser */ 93220);
/* harmony import */ var _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/platform-browser/animations */ 18366);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/common/http */ 31887);
/* harmony import */ var _core_interceptors_sequential_api_interceptor__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./@core/interceptors/sequential-api.interceptor */ 78821);
/* harmony import */ var _core_interceptors_session_expired_interceptor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./@core/interceptors/session-expired.interceptor */ 53308);
/* harmony import */ var _core_interceptors_dummy_api_interceptor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./@core/interceptors/dummy-api.interceptor */ 92048);
/* harmony import */ var _core_core_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./@core/core.module */ 82127);
/* harmony import */ var _theme_theme_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./@theme/theme.module */ 1230);
/* harmony import */ var _app_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./app.component */ 20721);
/* harmony import */ var _app_routing_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./app-routing.module */ 70809);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @nebular/theme */ 53881);
/* harmony import */ var ngforage__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ngforage */ 61192);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @ngx-translate/core */ 81633);
/* harmony import */ var _ngx_translate_http_loader__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ngx-translate/http-loader */ 73724);
/* harmony import */ var _angular_common_locales_id__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common/locales/id */ 41545);
/* harmony import */ var _angular_common_locales_id__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(_angular_common_locales_id__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @swimlane/ngx-datatable */ 85297);
/* harmony import */ var _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @sweetalert2/ngx-sweetalert2 */ 38402);
/* harmony import */ var angular_calendar__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! angular-calendar */ 330);
/* harmony import */ var angular_calendar_date_adapters_date_fns__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! angular-calendar/date-adapters/date-fns */ 1236);
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ 72075);
/* harmony import */ var _inactive_tenant_inactive_tenant_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./inactive-tenant/inactive-tenant.component */ 24294);
/* harmony import */ var _angular_service_worker__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @angular/service-worker */ 47699);
/* harmony import */ var _core_components_updater_updater_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./@core/components/updater/updater.component */ 25794);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../environments/environment */ 24766);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _ng_select_ng_select__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @ng-select/ng-select */ 21499);

/**
 * @license
 * Copyright Akveo. All Rights Reserved.
 * Licensed under the MIT License. See License.txt in the project root for license information.
 */


































function createTranslateLoader(http) {
    return new _ngx_translate_http_loader__WEBPACK_IMPORTED_MODULE_11__.TranslateHttpLoader(http, './assets/i18n/', '.json');
}
class AppModule {
    constructor(iconLibraries, ngSelectConfig) {
        this.iconLibraries = iconLibraries;
        this.ngSelectConfig = ngSelectConfig;
        this.iconLibraries.registerFontPack('loader', { iconClassPrefix: 'ldr' });
        this.ngSelectConfig.appendTo = 'body';
    }
}
AppModule.ɵfac = function AppModule_Factory(t) { return new (t || AppModule)(_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinject"](_nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbIconLibraries), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinject"](_ng_select_ng_select__WEBPACK_IMPORTED_MODULE_14__.NgSelectConfig)); };
AppModule.ɵmod = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdefineNgModule"]({ type: AppModule, bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_5__.AppComponent] });
AppModule.ɵinj = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdefineInjector"]({ providers: [
        _swimlane_ngx_datatable__WEBPACK_IMPORTED_MODULE_15__.ScrollbarHelper,
        {
            provide: ngforage__WEBPACK_IMPORTED_MODULE_16__.DEFAULT_CONFIG,
            useValue: {
                name: 'sokrates',
                driver: [
                    // defaults to indexedDB -> webSQL -> localStorage
                    ngforage__WEBPACK_IMPORTED_MODULE_16__.Driver.INDEXED_DB,
                    ngforage__WEBPACK_IMPORTED_MODULE_16__.Driver.LOCAL_STORAGE,
                ],
            },
        },
        { provide: (_angular_common_locales_id__WEBPACK_IMPORTED_MODULE_7___default()), useValue: 'id' },
        // Local dummy API responses (admin/admin) — must run before Sequential
        {
            provide: _angular_common_http__WEBPACK_IMPORTED_MODULE_17__.HTTP_INTERCEPTORS,
            useClass: _core_interceptors_dummy_api_interceptor__WEBPACK_IMPORTED_MODULE_2__.DummyApiInterceptor,
            multi: true,
        },
        // Sequential API Interceptor - ensures ALL HTTP requests run sequentially
        {
            provide: _angular_common_http__WEBPACK_IMPORTED_MODULE_17__.HTTP_INTERCEPTORS,
            useClass: _core_interceptors_sequential_api_interceptor__WEBPACK_IMPORTED_MODULE_0__.SequentialApiInterceptor,
            multi: true,
        },
        // Session Expired Interceptor - forces logout when the admission or monolith token expires (401)
        {
            provide: _angular_common_http__WEBPACK_IMPORTED_MODULE_17__.HTTP_INTERCEPTORS,
            useClass: _core_interceptors_session_expired_interceptor__WEBPACK_IMPORTED_MODULE_1__.SessionExpiredInterceptor,
            multi: true,
        },
    ], imports: [[
            _angular_platform_browser__WEBPACK_IMPORTED_MODULE_18__.BrowserModule,
            _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_19__.BrowserAnimationsModule,
            _angular_common_http__WEBPACK_IMPORTED_MODULE_17__.HttpClientModule,
            _app_routing_module__WEBPACK_IMPORTED_MODULE_6__.AppRoutingModule,
            _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbSidebarModule.forRoot(),
            _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbMenuModule.forRoot(),
            _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbDatepickerModule.forRoot(),
            _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbTimepickerModule.forRoot(),
            _nebular_date_fns__WEBPACK_IMPORTED_MODULE_20__.NbDateFnsDateModule.forRoot({
                parseOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
                formatOptions: { useAdditionalWeekYearTokens: true, useAdditionalDayOfYearTokens: true },
            }),
            _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbDialogModule.forRoot(),
            _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbWindowModule.forRoot(),
            _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbToastrModule.forRoot(),
            _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbChatModule.forRoot({
                messageGoogleMapKey: 'AIzaSyA_wNuCzia92MAmdLRzmqitRGvCF7wCZPY',
            }),
            _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_21__.SweetAlert2Module.forRoot({}),
            _core_core_module__WEBPACK_IMPORTED_MODULE_3__.CoreModule.forRoot(),
            _theme_theme_module__WEBPACK_IMPORTED_MODULE_4__.ThemeModule.forRoot(),
            _ngx_translate_core__WEBPACK_IMPORTED_MODULE_22__.TranslateModule.forRoot({
                defaultLanguage: 'en',
                loader: {
                    provide: _ngx_translate_core__WEBPACK_IMPORTED_MODULE_22__.TranslateLoader,
                    useFactory: createTranslateLoader,
                    deps: [_angular_common_http__WEBPACK_IMPORTED_MODULE_17__.HttpClient],
                },
            }),
            angular_calendar__WEBPACK_IMPORTED_MODULE_23__.CalendarModule.forRoot({
                provide: angular_calendar__WEBPACK_IMPORTED_MODULE_23__.DateAdapter,
                useFactory: angular_calendar_date_adapters_date_fns__WEBPACK_IMPORTED_MODULE_24__.adapterFactory,
            }),
            _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_25__.NgbModule,
            _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbLayoutModule,
            _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbCardModule,
            // ServiceWorkerModule.register('/ngsw-worker.js', { enabled: true, registrationStrategy: 'registerImmediately' }),
            _angular_service_worker__WEBPACK_IMPORTED_MODULE_26__.ServiceWorkerModule.register('/ngsw-worker.js', {
                enabled: _environments_environment__WEBPACK_IMPORTED_MODULE_10__.environment.production,
                registrationStrategy: 'registerWhenStable:3000',
            }),
        ]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵsetNgModuleScope"](AppModule, { declarations: [_app_component__WEBPACK_IMPORTED_MODULE_5__.AppComponent, _inactive_tenant_inactive_tenant_component__WEBPACK_IMPORTED_MODULE_8__.InactiveTenantComponent, _core_components_updater_updater_component__WEBPACK_IMPORTED_MODULE_9__.NewVersionCheckerComponent], imports: [_angular_platform_browser__WEBPACK_IMPORTED_MODULE_18__.BrowserModule,
        _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_19__.BrowserAnimationsModule,
        _angular_common_http__WEBPACK_IMPORTED_MODULE_17__.HttpClientModule,
        _app_routing_module__WEBPACK_IMPORTED_MODULE_6__.AppRoutingModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbSidebarModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbMenuModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbDatepickerModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbTimepickerModule, _nebular_date_fns__WEBPACK_IMPORTED_MODULE_20__.NbDateFnsDateModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbDialogModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbWindowModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbToastrModule, _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbChatModule, _sweetalert2_ngx_sweetalert2__WEBPACK_IMPORTED_MODULE_21__.SweetAlert2Module, _core_core_module__WEBPACK_IMPORTED_MODULE_3__.CoreModule, _theme_theme_module__WEBPACK_IMPORTED_MODULE_4__.ThemeModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_22__.TranslateModule, angular_calendar__WEBPACK_IMPORTED_MODULE_23__.CalendarModule, _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_25__.NgbModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbLayoutModule,
        _nebular_theme__WEBPACK_IMPORTED_MODULE_13__.NbCardModule, _angular_service_worker__WEBPACK_IMPORTED_MODULE_26__.ServiceWorkerModule] }); })();


/***/ }),

/***/ 24294:
/*!**************************************************************!*\
  !*** ./src/app/inactive-tenant/inactive-tenant.component.ts ***!
  \**************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "InactiveTenantComponent": function() { return /* binding */ InactiveTenantComponent; }
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _nebular_theme__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @nebular/theme */ 53881);


class InactiveTenantComponent {
    constructor() { }
    ngOnInit() {
    }
}
InactiveTenantComponent.ɵfac = function InactiveTenantComponent_Factory(t) { return new (t || InactiveTenantComponent)(); };
InactiveTenantComponent.ɵcmp = /*@__PURE__*/ _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: InactiveTenantComponent, selectors: [["skr-inactive-tenant"]], decls: 7, vars: 0, consts: [[1, "d-flex", "justify-content-center", "align-items-center", 2, "background-color", "white"], [1, "border-0"], [1, "justify-content-center"]], template: function InactiveTenantComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "nb-layout");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "nb-layout-column", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "nb-card", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "h1", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4, ":(");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, "Tenant is inactive");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    } }, directives: [_nebular_theme__WEBPACK_IMPORTED_MODULE_1__.NbLayoutComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_1__.NbLayoutColumnComponent, _nebular_theme__WEBPACK_IMPORTED_MODULE_1__.NbCardComponent], styles: ["h1[_ngcontent-%COMP%] {\n  margin-top: 0;\n  font-size: 3.5em;\n}\nmain[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100vh;\n  justify-content: center;\n  align-items: center;\n  display: flex;\n  flex-direction: column;\n}\n\n  .ng-dropdown-panel .ng-option {\n  white-space: normal !important;\n  word-wrap: break-word;\n  line-height: 1.4;\n  padding: 8px 12px;\n  height: auto;\n  min-height: auto;\n}\n  .ng-dropdown-panel .ng-option.ng-option-highlighted {\n  white-space: normal !important;\n}"] });


/***/ }),

/***/ 86960:
/*!***************************************!*\
  !*** ./src/environments/analytics.ts ***!
  \***************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "analytics": function() { return /* binding */ analytics; }
/* harmony export */ });
// Local/default builds do not collect analytics. Named builds replace this file.
const analytics = {
    enabled: false,
    measurementId: '',
    productId: 'admission',
    appVariant: 'default',
    environment: 'local',
};


/***/ }),

/***/ 24766:
/*!*****************************************!*\
  !*** ./src/environments/environment.ts ***!
  \*****************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "environment": function() { return /* binding */ environment; }
/* harmony export */ });
/**
 * @license
 * Copyright Akveo. All Rights Reserved.
 * Licensed under the MIT License. See License.txt in the project root for license information.
 */
// The file contents for the current environment will overwrite these during build.
// The build system defaults to the dev environment which uses `environment.ts`, but if you do
// `ng build --env=prod` then `environment.prod.ts` will be used instead.
// The list of which env maps to which file can be found in `.angular-cli.json`.
const environment = {
    local: true,
    production: false,
    /** Local-only dummy login (ignored when local=false). */
    dummyAuth: {
        username: 'admin',
        password: 'admin',
        token: 'dummy-local-token',
        tenantUuid: '00000000-0000-0000-0000-000000000001',
        tenantName: 'Local Dummy School',
    },
    api: {
        // url: 'api.sokrates.xyz',
        // secure: true,
        url: 'localhost:3000',
        secure: false,
    },
    spreadsheets: {
        url: 'http://localhost:3000',
    },
    upload: {
        url: 'apps.utils.sokrates.xyz:8001',
        secure: true,
        // url: 'localhost:8000',
        // secure: false,
    },
    notification: {
        onesignal: {
            appId: 'fa7c78c7-1af1-4b43-a84a-413d8c78a6a0',
            safari_web_id: 'web.onesignal.auto.1a1cd43f-104c-4ac2-b069-e07775f1eeb9',
        },
    },
    payportal: {
        url: 'http://localhost:4300',
        // url: 'https://payportal.sokrates.xyz',
    },
    export: {
        // url: 'export.sokrates.xyz:4430',
        url: 'export.sokrates.xyz:6969',
        secure: true,
    },
    webSocket: {
        url: 'websocketserverdev.sokrates.co.id:8081/lms',
        secure: true,
        // url: 'localhost:8081/lms',
        // secure: false,
        // url: 'p2rjmfud81.execute-api.ap-southeast-1.amazonaws.com/dev',
        // url: 'p2rjmfud81.execute-api.ap-southeast-1.amazonaws.com/dev',
        // secure: true
    },
    system: {
        url: 'system.api.sokrates.xyz',
        secure: true,
    },
    client: {
        url: 'CLIENT_API_URL',
        secure: false,
    },
    survey: {
        url: 'survey.sokrates.xyz',
        secure: true,
        // url: 'localhost:5000',
        // secure: false,
    },
    support: {
        url: 'https://support.sokrates.xyz',
        src: 'support.sokrates.xyz/assets/widget/sokrates-support-widget.js',
        jwtKey: 'auth.token',
        product: 'admission',
        apiUrl: 'api.sokrates.xyz',
        wsUrl: 'websocketserverdev.sokrates.co.id:8085/support',
        requiredTask: 'SUPPORT_CHATBOT_ADMISSION',
        secure: true,
    },
};


/***/ }),

/***/ 8835:
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/platform-browser */ 93220);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 42741);
/* harmony import */ var _app_app_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app/app.module */ 50023);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./environments/environment */ 24766);

/**
 * @license
 * Copyright Akveo. All Rights Reserved.
 * Licensed under the MIT License. See License.txt in the project root for license information.
 */



if (_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.production) {
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.enableProdMode)();
}
_angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__.platformBrowser().bootstrapModule(_app_app_module__WEBPACK_IMPORTED_MODULE_0__.AppModule)
    .catch(err => console.error(err));


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ "use strict";
/******/ 
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["vendor"], function() { return __webpack_exec__(8835); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);