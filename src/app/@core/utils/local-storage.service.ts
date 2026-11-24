import { notifyAnalyticsIdentityChanged } from '../../analytics/analytics-identity';
import {Injectable} from '@angular/core';
import {CachedItem, NgForage, NgForageCache} from 'ngforage';
import {fromPromise, pipe} from 'rxjs/internal-compatibility';
import {Observable, throwError} from 'rxjs';
import {catchError, map} from 'rxjs/operators';
import {ConfigService} from './config.service';


@Injectable({
  providedIn: 'root',
})
export class LocalStorageService {
  constructor(
    private readonly ngf: NgForage,
    private readonly cache: NgForageCache,
    private configService: ConfigService,
  ) {

    this.cache.cacheTime = 1000 * 60 * 60;
  }

  /**
   *
   * @param key
   * @param value
   * @returns {string}
   */
  public setItem<T>(key: string, value: T): Observable<T> {
    return fromPromise(this.ngf.setItem(key, value).then(storedValue => { notifyAnalyticsIdentityChanged(); return storedValue; }));
  }

  /**
   *
   * @param key
   * @returns {string}
   */
  public getItem<T>(key: string): Observable<T> {
    return fromPromise(this.ngf.getItem(key));
  }

  /**
   *
   * @param key
   */
  public getCachedItem<T = any>(key: string): Promise<T | null> {
    return this.cache.getCached<T>(key)
      .then((r: CachedItem<T>) => {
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
  public removeItem(key: string): Observable<void> {
    return fromPromise(this.ngf.removeItem(key).then(storedValue => { notifyAnalyticsIdentityChanged(); return storedValue; }));
  }

  localStorageCacheHttp(url: string, params: any = null) {
    let newUrl = url;
    if (params) {
      newUrl += '###' + JSON.stringify(params);
    }

    return pipe(
      map(res => {
        this.setItem(newUrl, res);
        return res;
      }),
      catchError(err => {

        return this.getItem(newUrl)
          .pipe(map(res => {
            if (res === null) {
              throw throwError(err);
            }

            res['cache'] = true;

            return res;
          }), catchError(() => {
            return throwError(err);
          }));
      }),
    );
  }

  clear() {
    this.ngf.clear().then(() => { notifyAnalyticsIdentityChanged(); });
    notifyAnalyticsIdentityChanged();

    // client.* is tenant config (monolith url, hostname, logo, themes), not session data.
    // initConfig() does not restore it, and the tenant lookup only runs when the login page is created,
    // so keep it across clear() instead of losing it until the next full reload.
    const clientConfig: { [key: string]: string } = {};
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
