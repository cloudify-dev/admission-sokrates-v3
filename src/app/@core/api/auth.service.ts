// tslint:disable:no-console
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { from, Observable, Subject, of } from 'rxjs';
import { map, switchMap, tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';
import { ConfigService } from '../utils/config.service';
import { LocalStorageService } from '../utils/local-storage.service';
import { ROLE, RoleModel } from '../data/roles';
import { ApiModel } from '../data/api';
import { ApiService } from './api.service';
import { UserModel } from '../data/users';
import { environment } from '../../../environments/environment';
import * as AllPermissions from '../data/permissions';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  // private service = 'auth';
  // private urlAuthV1 = '/v1';

  private service = 'auth-http';
  private urlAuthV1 = '/v2';

  // private serviceHttp = 'auth-http';
  // private urlAuthV2 = '/v2';

  public loadingFull = new Subject<boolean>();

  public userIsSuperAdmin = this._checkRole(ROLE.superadmin).toPromise();

  public userRole = {};
  public userPermission = {};

  // Cache untuk check() method
  private checkCache: { result: any; timestamp: number; expiresAt?: number } | null = null;
  private readonly CHECK_CACHE_DURATION_MS = 5000; // Cache 5 detik (fallback jika tidak ada exp dari API)

  // List of callers yang TIDAK boleh menggunakan cache (harus selalu hit API)
  private readonly NO_CACHE_CALLERS = [
    // Add caller names here that should always hit API
    // Example: 'my-component', 'profile-page', etc.
  ];

  private _uniqueUserAccess = (userAccess: any) => {
    const set = new Set();
    return userAccess.filter(
      (o) =>
        !set.has(o['school_location_id'] + o['school_level_id']) &&
        set.add(o['school_location_id'] + o['school_level_id']),
    );
  }

  constructor(
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute,
    private configService: ConfigService,
    private localStorageService: LocalStorageService,
    private apiService: ApiService,
  ) {}

  async getTokenMonolith(): Promise<any> {
    return await this.localStorageService.getItem(ConfigService.localStorage.token_monolith).toPromise();
  }

  async httpOptionWithTokenMonolith(param = null) {
    const token = await this.getTokenMonolith();

    return {
      headers: new HttpHeaders({
        // 'Content-Type':  'application/json',
        Authorization: 'Bearer ' + token,
        // 'session': this.getSessionId() || '1'
      }),
      params: param,
    };
  }

  async httpOptionWithToken(param = null) {
    const token = await this.localStorageService.getItem(ConfigService.localStorage.token).toPromise();

    return {
      headers: new HttpHeaders({
        // 'Content-Type':  'application/json',
        Authorization: 'Bearer ' + token,
        // 'session': this.getSessionId() || '1'
      }),
      params: param,
    };
  }

  setToken(token: { token; expires_in }, real: boolean = false): Observable<string> {
    // tslint:disable-next-line:no-console
    // console.log('token', token);

    this.configService.setConfig(ConfigService.localStorage.token, token.token);

    if (real) {
      return this.localStorageService.setItem(ConfigService.localStorage.token, token.token).pipe(
        (a) => this.localStorageService.setItem(ConfigService.localStorage.token_real, token.token),
        (b) => this.localStorageService.setItem(ConfigService.localStorage.token_expires_in, token.expires_in),
      );
    }

    return this.localStorageService
      .setItem(ConfigService.localStorage.token, token.token)
      .pipe((a) => this.localStorageService.setItem(ConfigService.localStorage.token_expires_in, token.expires_in));
  }

  setTokenMonolith(token: { access_token: string }): Observable<string> {
    return this.localStorageService.setItem(ConfigService.localStorage.token_monolith, token.access_token);
  }

  getToken(real: boolean = false): Observable<string> {
    if (real) {
      return this.localStorageService.getItem(ConfigService.localStorage.token_real);
    }
    return this.localStorageService.getItem(ConfigService.localStorage.token);
  }

  getTokenExpiresIn(): Observable<string> {
    return this.localStorageService.getItem(ConfigService.localStorage.token_expires_in);
  }

  setLanguage(lang = 'id', real = false) {
    if (real) {
      return this.localStorageService.setItem('lang', lang).pipe((a) => this.localStorageService.setItem('lang', lang));
    }

    return this.localStorageService.setItem('lang', lang);
  }

  getLanguage(): Observable<string> {
    return this.localStorageService.getItem('lang');
  }

  setUser(user: any, real: boolean = false): Observable<UserModel> {
    if (real) {
      return this.localStorageService
        .setItem('auth.user', user)
        .pipe((a) => this.localStorageService.setItem('auth.user_real', user));
    }

    return this.localStorageService.setItem('auth.user', user);
  }

  getUser(real: boolean = false): Observable<UserModel> {
    if (real) {
      return this.localStorageService.getItem('auth.user_real');
    }
    return this.localStorageService.getItem('auth.user');
  }

  setProducts(products: any): Observable<UserModel> {
    return this.localStorageService.setItem('products', products);
  }

  getProducts(): Observable<any> {
    return this.localStorageService.getItem('products');
  }

  setRoles(roles: Array<string>, real: boolean = false): Observable<Array<string>> {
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
  _checkRole(role: string, real: boolean = false): Observable<boolean> {
    if (real) {
      return this.localStorageService.getItem('auth.roles_real').pipe(
        map((roles: Array<string>) => {
          const regex = new RegExp(roles.join('|'), 'i');
          return regex.test(role);
        }),
      );
    }
    return this.localStorageService.getItem('auth.roles').pipe(
      map((roles: Array<string>) => {
        // Eko : Menghindari error di sisi front end untuk meningkatkan load page
        if (roles !== null && roles.length > 0) {
          this._setUserRole(roles);

          const regex = new RegExp(roles.join('|'), 'i');

          return regex.test(role);
        } else {
          roles = null;
          this._setUserRole(roles);

          const regex = new RegExp(roles.join('|'), 'i');
          return regex.test(role);
          // return false;
        }
      }),
    );
  }

  private _setUserRole(roles: Array<string>) {
    if (roles !== null) {
      this.userRole = Object.assign(
        {},
        ...roles.map((role) => ({
          [role]: true,
        })),
      );
    }
  }

  _setUserPermission(isSuperAdmin: boolean, permissions: any) {
    if (isSuperAdmin) {
      for (const permission of permissions) {
        this.userPermission[permission.permission_name] = true;
      }
    } else {
      for (const permission in permissions) {
        if (permission && permissions[permission] === true) {
          this.userPermission[permission] = true;
        }
      }
    }
  }

  async setRolesAndPermissions(rolesAndPermissions: Array<any>): Promise<any> {
    return this.localStorageService.setItem('auth.roles_permissions', rolesAndPermissions).toPromise();
  }

  async checkUserHasRoles(roles: Array<string>, logical: 'or' | 'and' = 'or'): Promise<boolean> {
    const isSuperAdmin = await this.userIsSuperAdmin;
    if (isSuperAdmin) {
      return true;
    }

    return this.localStorageService
      .getItem('auth.roles_permissions')
      .pipe(
        map((rolesPermissions: Array<any>) => {
          if (logical === 'or') {
            return rolesPermissions.some((i) => roles.includes(i.role_name));
          }

          return rolesPermissions.every((i) => roles.includes(i.role_name));
        }),
      )
      .toPromise();
  }

  async checkUserHasPermissions(permissions: Array<string>, logical: 'or' | 'and' = 'or'): Promise<boolean> {
    const isSuperAdmin = await this.userIsSuperAdmin;
    if (isSuperAdmin) {
      return true;
    }

    return this.localStorageService
      .getItem('auth.roles_permissions')
      .pipe(
        map((rolesPermissions: Array<any>) => {
          if (logical === 'or') {
            return rolesPermissions.some((i) => permissions.includes(i.permission_name));
          }

          return rolesPermissions.every((i) => permissions.includes(i.permission_name));
        }),
      )
      .toPromise();
  }

  async getUserAccess(): Promise<Array<{ school_location_id; school_level_id }>> {
    return this.localStorageService
      .getItem('auth.roles_permissions')
      .pipe(
        map((rolesPermissions: Array<any>) => {
          return this._uniqueUserAccess(
            rolesPermissions.map((i) => {
              return {
                school_location_id: i.school_location_id,
                school_level_id: i.school_level_id,
              };
            }),
          );
        }),
      )
      .toPromise();
  }

  async getUserAccessV2(): Promise<Array<{ school_location_id: number; school_level_id: number }>> {
    return this.localStorageService
      .getItem('auth.user.access')
      .pipe(
        map((userAccess: any) => {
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
        }),
      )
      .toPromise();
  }

  async filterItemsByUserAccess(items: Array<any>): Promise<Array<any>> {
    if (items.length === 0) {
      return [];
    }

    if (!items[0].hasOwnProperty('school_location_id') || !items[0].hasOwnProperty('school_level_id')) {
      throw new Error(`object ga punya property school_location_id! ${JSON.stringify(items[0])}`);
    }

    if (await this.userIsSuperAdmin) {
      return items;
    }

    const userAccess = await this.getUserAccessV2();

    if (userAccess.length === 0) {
      return items;
    }

    const results = items.filter((i) => {
      return userAccess.find(
        (j) =>
          Number(j.school_location_id) === Number(i.school_location_id) &&
          Number(j.school_level_id) === Number(i.school_level_id),
      );
    });

    if (results.length === 0) {
      return items;
    }

    return results;
  }

  /**
   * ambil list school_location_id & school_level_id dari role
   * @param roles
   * @param logical
   */
  async getUserAccessByRoles(
    roles: Array<string>,
    logical: 'or' | 'and' = 'or',
  ): Promise<{ [key: string]: Array<{ school_location_id; school_level_id }> }> {
    return this.localStorageService
      .getItem('auth.roles_permissions')
      .pipe(
        map((rolesPermissions: Array<any>) => {
          return Object.assign(
            {},
            ...roles.map((role) => ({
              [role]: this._uniqueUserAccess(
                rolesPermissions
                  .filter((i) => i.role_name === role)
                  .map((i) => {
                    return {
                      school_location_id: i.school_location_id,
                      school_level_id: i.school_level_id,
                    };
                  }),
              ),
            })),
          );
        }),
      )
      .toPromise();
  }

  async saveLoginInfoToLocalStorage(data: any) {
    this.localStorageService.setItem('auth.user.access', data.access).subscribe(
      (response) => {},
      (error) => {
        console.error(error);
      },
    );
    this.localStorageService.setItem('auth.user.permissions', data.permissions).subscribe(
      (response) => {},
      (error) => {
        console.error(error);
      },
    );
    this.localStorageService.setItem('auth.user.permission_roles', data.permissions_roles).subscribe(
      (response) => {},
      (error) => {
        console.error(error);
      },
    );
    this.localStorageService.setItem('auth.user.roles', data.roles).subscribe(
      (response) => {},
      (error) => {
        console.error(error);
      },
    );
    this.localStorageService.setItem('auth.user.token', data.token).subscribe(
      (response) => {},
      (error) => {
        console.error(error);
      },
    );
    this.localStorageService.setItem('auth.user.token_next', data.token_next).subscribe(
      (response) => {},
      (error) => {
        console.error(error);
      },
    );
    this.localStorageService.setItem('auth.user.info', data.user).subscribe(
      (response) => {},
      (error) => {
        console.error(error);
      },
    );
  }

  setSokratesMultitenantData(data: any): Observable<any> {
    return this.localStorageService.setItem('sokrates_multitenant', data);
  }

  getSokratesMultitenantData(): Observable<any> {
    return this.localStorageService.getItem('sokrates_multitenant');
  }

  captcha(): Observable<any> {
    const url = this.configService.getApiUrl(this.service, `${this.urlAuthV1}/captcha`);
    return this.http.get<any>(url);
  }

  validateCaptcha(data: any): Observable<any> {
    const url = this.configService.getApiUrl(this.service, `${this.urlAuthV1}/validate-captcha`);
    return this.http.post<any>(url, data);
  }

  login(data: any): Observable<any> {
    const url = this.configService.getApiUrl(
      this.service,
      `${this.urlAuthV1}/login-admission/customer/auth/login-direct`,
    );
    return this.http.post<any>(url, data);
  }

  resendAdmissionVerificationEmail(data: any): Observable<any> {
    const url = this.configService.getApiUrl(this.service, `${this.urlAuthV1}/email/resend-verification`);
    return this.http.post<any>(url, data);
  }

  verifyMFA(token: number, tokenType: string, username: string, password: string) {
    const url = this.configService.getApiUrl(this.service, `${this.urlAuthV1}/authless/verify-mfa`);

    // const url = 'http://localhost:3000/auth-http/v2/authless/verify-mfa';
    return this.http.post<any>(url, {
      token: token,
      token_type: tokenType,
      username: username,
      password: password,
      client_url: this.configService.getConfig('client.hostname'),
    });
  }

  registerPpdb(data: any): Observable<any> {
    const url = this.configService.getApiUrl(this.service, `${this.urlAuthV1}/register/ppdb`);
    return this.http.post<any>(url, data);
  }

  registerPpdbMonolith(data: any): Observable<any> {
    const url = this.configService.getClientUrl().concat(`/customer/authless/registration/ppdb`);
    return this.http.post<any>(url, data);
  }

  loginByToken(): Observable<any> {
    // return this.apiService.post(this.service, `${this.urlAuthV1}/login/token`);
    return this.apiService.post(this.service, `${this.urlAuthV1}/login-admission/login/token`);
  }

  switchAccount(data: any): Observable<any> {
    const url = this.configService.getApiUrl(this.service, `${this.urlAuthV1}/switch-account`);
    return this.getToken(true).pipe(
      switchMap((token) => {
        if (!token) {
          return new BehaviorSubject<boolean>(false);
        }

        return this.http.post<any>(url, data, {
          headers: new HttpHeaders({
            Authorization: 'Bearer ' + token,
          }),
        });
      }),
    );
  }

  loginSelect(data: any, real: boolean = false): Observable<any> {
    // set student_ids string jadi array
    if (typeof data.user?.student_ids === 'string') {
      data.user.student_ids = data.user?.student_ids.split(';').map((i) => +i);
    }

    return from(
      new Promise(async (resolve) => {
        // set auth data
        await this.setLanguage(data.setting?.lang ? data.setting.lang : 'id', real);
        await this.setToken(data.token, real).toPromise();
        await this.setTokenMonolith(data.token).toPromise();
        await this.setUser(data.user, real).toPromise();
        await this.setRoles(data.roles, real);
        await this.setProducts(data.products);
        this.userIsSuperAdmin = this._checkRole(ROLE.superadmin).toPromise();

        // set others data
        await this.setSokratesMultitenantData(data.sokrates_multitenant).toPromise();

        resolve(true);
      }),
    );
  }

  /**
   * Check if cached result is still valid
   */
  private isCheckCacheValid(): boolean {
    if (!this.checkCache) {
      return false;
    }

    const now = Date.now();
    let isValid: boolean;

    // If we have expiresAt from API response, use it
    if (this.checkCache.expiresAt) {
      isValid = now < this.checkCache.expiresAt;
      if (!isValid) {
        // console.log('[AuthService] Cache expired based on API exp');
      }
    } else {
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
  private getCheckCachedResult(): any | null {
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
  private cacheCheckResult(result: any, exp?: number): void {
    const now = Date.now();
    let expiresAt: number | undefined;

    if (exp) {
      // Convert exp (Unix timestamp in seconds) to milliseconds
      expiresAt = exp * 1000;
      const expiresInSeconds = Math.floor((expiresAt - now) / 1000);
      // console.log(`[AuthService] Cached check() result (expires in ${expiresInSeconds}s based on API exp)`);
    } else {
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
  public clearCheckCache(): void {
    this.checkCache = null;
    // console.log('[AuthService] Check cache cleared');
  }

  /**
   * Check user authentication status
   * @param caller - Name of the caller (for logging and cache control)
   * @returns Observable with user data
   */
  check(caller: string): Observable<any> {
    const url = this.configService.getApiUrl(this.service, `${this.urlAuthV1}/me`);

    // tslint:disable-next-line:no-console
    // console.log('[AuthService] check() called by:', caller);

    // Check if this caller should bypass cache
    const shouldBypassCache = this.NO_CACHE_CALLERS.includes(caller);

    if (shouldBypassCache) {
      // console.log(`[AuthService] Bypassing cache for caller: ${caller} (configured to always hit API)`);
    } else {
      // Check cache first (for guards and other callers)
      const cachedResult = this.getCheckCachedResult();
      if (cachedResult !== null) {
        return of(cachedResult);
      }
    }

    // If not cached or bypass cache, call API
    // console.log(`[AuthService] Calling API /me for: ${caller}`);
    return this.getToken().pipe(
      switchMap((token) => {
        // tslint:disable-next-line:no-console
        // console.log('token CHECK', token);

        if (!token) {
          return new BehaviorSubject<boolean>(false);
        }

        // Local dummy session — skip /me API
        if (environment.local && token === environment.dummyAuth?.token) {
          this.ensureDummyPermissions();
          const dummyCheck = {
            status: true,
            data: {
              exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24,
              // Some pages read profile.tenant_uuid from check() data root
              tenant_uuid: environment.dummyAuth.tenantUuid,
              user: {
                user_id: 1,
                username: environment.dummyAuth.username,
                email: 'admin@local.dev',
                name: 'Local Admin',
                tenant_uuid: environment.dummyAuth.tenantUuid,
                blocked: false,
                canceled: false,
              },
              roles: [ROLE.admin, ROLE.superadmin],
            },
          };
          this.cacheCheckResult(dummyCheck, dummyCheck.data.exp);
          return of(dummyCheck);
        }

        return this.http.get<any>(url, {
          headers: new HttpHeaders({
            Authorization: 'Bearer ' + token,
          }),
        });
      }),
      tap((res) => {
        // Cache the result if not bypassing cache
        if (!shouldBypassCache && res && res.status) {
          const exp = res.data?.exp;
          this.cacheCheckResult(res, exp);
        }
      }),
    );
  }

  isDummyLocalSession(token?: string): boolean {
    if (!environment.local || !environment.dummyAuth?.token) {
      return false;
    }
    let stored: string = null;
    try {
      stored = this.configService.getConfig('auth.token') || localStorage.getItem('auth.token');
    } catch {
      stored = null;
    }
    return (token || stored) === environment.dummyAuth.token;
  }

  /** Grant every known permission for local dummy sessions (*ngIf gates). */
  ensureDummyPermissions(): void {
    if (!environment.local || !environment.dummyAuth) {
      return;
    }
    const dummyPermissionList = (Object.values(AllPermissions) as unknown[])
      .filter((value): value is string => typeof value === 'string')
      .map((permission_name) => ({ permission_name }));
    this.userPermission = {};
    this._setUserPermission(true, dummyPermissionList);
    this.userIsSuperAdmin = Promise.resolve(true);
  }

  refresh(): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `${this.urlAuthV1}/refresh`);
  }

  logout() {
    this.clearCheckCache(); // Clear cache on logout
    this.localStorageService.clear();
    window.location.reload();
  }

  private sessionExpiredHandled = false;

  /**
   * Forces logout when either the admission (microservice) token or the
   * monolith token has expired (401), since a valid session requires both.
   */
  async forceLogoutSessionExpired(): Promise<void> {
    if (this.sessionExpiredHandled) {
      return;
    }
    this.sessionExpiredHandled = true;

    const Swal = (await import('sweetalert2')).default;
    const lang = (await this.getLanguage().toPromise()) || 'id';
    const t =
      lang === 'id'
        ? { title: 'Sesi Berakhir', text: 'Sesi Anda telah berakhir. Silakan login kembali.', confirm: 'OK' }
        : { title: 'Session Expired', text: 'Your session has expired. Please log in again.', confirm: 'OK' };

    await Swal.fire({
      icon: 'warning',
      title: t.title,
      text: t.text,
      confirmButtonText: t.confirm,
      allowOutsideClick: false,
      allowEscapeKey: false,
    });

    this.logout();
  }

  interceptAutoLogin() {
    this.route.queryParams.subscribe((res) => {
      if (res.token) {
        this.loadingFull.next(true);
        this.setToken(
          {
            token: res.token,
            expires_in: null,
          },
          true,
        )
          .pipe(switchMap(() => this.loginByToken()))
          .subscribe(
            async (res2) => {
              if (res2.status) {
                await this.saveLoginInfoToLocalStorage(res2.data);
                this.loginSelect(res2.data, true).subscribe(() => {
                  if (res.redirect_to) {
                    this.router.navigate([res.redirect_to]);
                  } else {
                    this.router.navigate(['/pages']);
                  }
                });
              } else {
                this.loadingFull.next(false);
              }
            },
            (err2) => {
              this.loadingFull.next(false);
            },
          );
      }
    });
  }

  getUsers(params: any, real: boolean = false): Observable<ApiModel<UserModel[]>> {
    return this.apiService.get(this.service, `${this.urlAuthV1}/users`, params, true, real);
  }

  getUserDetail(id: number): Observable<ApiModel<UserModel>> {
    return this.apiService.get(this.service, `${this.urlAuthV1}/users/${id}`);
  }

  createUser(role: RoleModel): Observable<ApiModel<UserModel>> {
    return this.apiService.post(this.service, `${this.urlAuthV1}/users`, role);
  }

  getRoles(params: any, real: boolean = false): Observable<ApiModel<RoleModel[]>> {
    return this.apiService.get(this.service, `${this.urlAuthV1}/roles`, params, true, real);
  }

  getRole(id: number): Observable<ApiModel<RoleModel>> {
    return this.apiService.get(this.service, `${this.urlAuthV1}/roles/${id}`);
  }

  createRole(role: RoleModel): Observable<ApiModel<RoleModel>> {
    return this.apiService.post(this.service, `${this.urlAuthV1}/roles`, role);
  }

  updateRole(role: RoleModel): Observable<ApiModel<RoleModel>> {
    return this.apiService.patch(this.service, `${this.urlAuthV1}/roles/${role.role_id}`, role);
  }

  deleteRole(id: number): Observable<ApiModel<RoleModel>> {
    return this.apiService.delete(this.service, `${this.urlAuthV1}/roles/${id}`);
  }

  accountCheckEmail(email: string): Observable<ApiModel<boolean>> {
    return this.apiService.get(this.service, `${this.urlAuthV1}/account/check/email`, {
      email,
    });
  }

  accountCheckUsername(username: string): Observable<ApiModel<boolean>> {
    return this.apiService.get(this.service, `${this.urlAuthV1}/account/check/username`, {
      username,
    });
  }

  accountProfileGet(): Observable<ApiModel<UserModel>> {
    return this.apiService.get(this.service, `${this.urlAuthV1}/account/profile`);
  }

  accountProfileUpdate(user: UserModel): Observable<ApiModel<UserModel>> {
    return this.apiService.post(this.service, `${this.urlAuthV1}/account/profile`, user);
  }

  changePassword(param: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `${this.urlAuthV1}/account/change-password`, param);
  }

  resetCandidatePassword(param: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `${this.urlAuthV1}/users/reset-candidate-password`, param);
  }

  userPermissionGet(): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `${this.urlAuthV1}/login-admission/customer/auth/user-permissions`);

    // return this.apiService.get(this.service, `${this.urlAuthV1}/user-permissions`);
    // const url = this.configService.getApiUrl(this.service, `${this.urlAuthV1}/login-admission/customer/auth/permissions`);
    // return this.http.get<any>(url);
    //
    // return this.apiService.get(this.service, `${this.urlAuthV1}/login-admission/customer/auth/permissions`);
  }

  userRolesAndPermissionGet(): Observable<ApiModel<UserModel[]>> {
    return this.apiService.get(this.service, `${this.urlAuthV1}/login-admission/customer/auth/user-roles-permissions`);

    // return this.apiService.get(this.service, `${this.urlAuthV1}/user-roles-permissions`);
  }

  permissionAll(): Observable<ApiModel<Array<string>>> {
    // return this.apiService.get(this.service, `${this.urlAuthV1}/login-admission/customer/auth/permissions`);

    return this.apiService.get(this.service, `${this.urlAuthV1}/permissions`);
  }

  rolePermissionGet(roleId: number): Observable<ApiModel<Array<any>>> {
    return this.apiService.get(this.service, `${this.urlAuthV1}/roles/${roleId}/permissions`);
  }

  rolePermissionUpdate(roleId: number, data: any): Observable<ApiModel<Array<string>>> {
    return this.apiService.patch(this.service, `${this.urlAuthV1}/roles/${roleId}/permissions`, data);
  }

  userRoleGet(userId: number): Observable<ApiModel<Array<RoleModel>>> {
    return this.apiService.get(this.service, `${this.urlAuthV1}/users/${userId}/roles`);
  }

  userRoleUpdate(userId: number, data: any): Observable<ApiModel<Array<RoleModel>>> {
    return this.apiService.patch(this.service, `${this.urlAuthV1}/users/${userId}/roles`, data);
  }

  userMaximumUsername(): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `${this.urlAuthV1}/users/username/maximum`);
  }

  roleList(): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `${this.urlAuthV1}/get-role-list`);
  }
  userList(roleId: number, schoolId: number): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `${this.urlAuthV1}/get-user-list/${roleId}/${schoolId}`);
  }

  getUsersForLibrary(userId: number): Observable<ApiModel<Array<any>>> {
    return this.apiService.get(this.service, `${this.urlAuthV1}/user-list-library?user_id=${userId}`);
  }

  getLibraryRoles(): Observable<ApiModel<Array<any>>> {
    return this.apiService.get(this.service, `${this.urlAuthV1}/role-list-library`);
  }

  // MANAGEMENT
  resetPassword(params: any): Observable<ApiModel<any>> {
    return this.apiService.patch(this.service, `${this.urlAuthV1}/managements/reset-password`, params);
  }

  userLanguageSetting(params: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `${this.urlAuthV1}/monolith/customer/user/settings`, params);
  }

  checkForceChangeDefaultPassword(body: any): Observable<any> {
    return this.apiService.post(this.service, `${this.urlAuthV1}/users/check-force-change-password`, body);
  }

  updateForceChangePassword(body: {
    old_password: string | null;
    new_password: string;
    new_password_confirm: string;
    bypass_credential_check?: boolean;
  }): Observable<any> {
    return this.apiService.post(this.service, `${this.urlAuthV1}/users/update-password`, body);
  }

  private async getForceChangePasswordTranslations() {
    const lang = (await this.getLanguage().toPromise()) || 'id';
    const translations = {
      en: {
        title: 'Change Password',
        description: (product: string) =>
          `Your password on product <strong>${product}</strong> is still the same as the system template password. ` +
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
        description: (product: string) =>
          `Password Anda pada product <strong>${product}</strong> masih sama dengan password template dari system. ` +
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
  }

  async handleForceChangeDefaultPassword(): Promise<void> {
    const Swal = (await import('sweetalert2')).default;

    try {
      const token = await this.getToken().toPromise();
      if (environment.local && this.isDummyLocalSession(token)) {
        return;
      }

      const user = await this.getUser().toPromise();
      if (!user) {
        return;
      }

      const response: any = await this.checkForceChangeDefaultPassword(user).toPromise();

      if (response?.status !== true) {
        return;
      }

      const { force_change_default_password, current_password_same_as_default, product } = response.data;

      if (!force_change_default_password || !current_password_same_as_default) {
        return;
      }

      const t = await this.getForceChangePasswordTranslations();

      let passwordChanged = false;
      while (!passwordChanged) {
        const result = await Swal.fire({
          title: t.title,
          html:
            `<p style="margin-bottom: 16px; color: #555; font-size: 14px;">${t.description(product)}</p>` +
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
              const input = document.getElementById(targetId) as HTMLInputElement;
              const iconEye = btn.querySelector('.icon-eye') as HTMLElement;
              const iconEyeOff = btn.querySelector('.icon-eye-off') as HTMLElement;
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
              input.addEventListener('keydown', (e: KeyboardEvent) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  const confirmBtn = document.querySelector('.swal2-confirm') as HTMLButtonElement;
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
            const newPassword = (document.getElementById('swal-new-password') as HTMLInputElement).value;
            const confirmPassword = (document.getElementById('swal-confirm-password') as HTMLInputElement).value;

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
        } as any);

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

          const updateResponse: any = await this.updateForceChangePassword(result.value).toPromise();

          if (updateResponse?.status === true) {
            const recheckUser = await this.getUser().toPromise();
            const recheckResponse: any = await this.checkForceChangeDefaultPassword(recheckUser).toPromise();

            if (
              recheckResponse?.status === true &&
              recheckResponse.data.force_change_default_password === true &&
              recheckResponse.data.current_password_same_as_default === false
            ) {
              passwordChanged = true;
              await Swal.fire({
                icon: 'success',
                title: t.success,
                text: t.successText,
                confirmButtonColor: '#3085d6',
              });
            } else {
              await Swal.fire({
                icon: 'warning',
                title: t.stillSameTitle,
                text: t.stillSameText,
                confirmButtonColor: '#3085d6',
              });
            }
          } else {
            const errorMsg = updateResponse?.message || t.failedDefault;
            await Swal.fire({
              icon: 'error',
              title: t.failed,
              text: errorMsg,
              confirmButtonColor: '#3085d6',
            });
          }
        } catch (err) {
          await Swal.fire({
            icon: 'error',
            title: t.errorTitle,
            text: t.errorText,
            confirmButtonColor: '#3085d6',
          });
        }
      }
    } catch (err) {
      console.error('Error checking force change password:', err);
    }
  }

  // authless
  checkEmailExists(email: string) {
    const url = this.configService.getApiUrl(this.service, `${this.urlAuthV1}/register/check-email`);
    return this.http.get<any>(url, {
      params: { email },
    });
  }

  generateEncryptedToken(params: any): Observable<ApiModel<any>> {
    return this.apiService.post(this.service, `${this.urlAuthV1}/generate-encrypted-token`, params);
  }
}
