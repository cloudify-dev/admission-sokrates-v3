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
    const url = this.configService.getConfig('client.url').concat(`/customer/authless/registration/ppdb`);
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
        console.log('[AuthService] Cache expired based on API exp');
      }
    } else {
      // Fallback to time-based cache duration
      isValid = now - this.checkCache.timestamp < this.CHECK_CACHE_DURATION_MS;
      if (!isValid) {
        console.log('[AuthService] Cache expired based on duration');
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
      console.log('[AuthService] Using cached result for check()');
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
      console.log(`[AuthService] Cached check() result (expires in ${expiresInSeconds}s based on API exp)`);
    } else {
      console.log(
        `[AuthService] Cached check() result (expires in ${
          this.CHECK_CACHE_DURATION_MS / 1000
        }s based on default duration)`,
      );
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
    console.log('[AuthService] Check cache cleared');
  }

  /**
   * Check user authentication status
   * @param caller - Name of the caller (for logging and cache control)
   * @returns Observable with user data
   */
  check(caller: string): Observable<any> {
    const url = this.configService.getApiUrl(this.service, `${this.urlAuthV1}/me`);

    // tslint:disable-next-line:no-console
    console.log('[AuthService] check() called by:', caller);

    // Check if this caller should bypass cache
    const shouldBypassCache = this.NO_CACHE_CALLERS.includes(caller);

    if (shouldBypassCache) {
      console.log(`[AuthService] Bypassing cache for caller: ${caller} (configured to always hit API)`);
    } else {
      // Check cache first (for guards and other callers)
      const cachedResult = this.getCheckCachedResult();
      if (cachedResult !== null) {
        return of(cachedResult);
      }
    }

    // If not cached or bypass cache, call API
    console.log(`[AuthService] Calling API /me for: ${caller}`);
    return this.getToken().pipe(
      switchMap((token) => {
        // tslint:disable-next-line:no-console
        // console.log('token CHECK', token);

        if (!token) {
          return new BehaviorSubject<boolean>(false);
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
          console.log('res cache', res);
          const exp = res.data?.exp;
          this.cacheCheckResult(res, exp);
        }
      }),
    );
  }

  refresh(): Observable<ApiModel<any>> {
    return this.apiService.get(this.service, `${this.urlAuthV1}/refresh`);
  }

  logout() {
    this.clearCheckCache(); // Clear cache on logout
    this.localStorageService.clear();
    window.location.reload();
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
