import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { shareReplay } from 'rxjs/operators';
import { ApiModel } from '../data/api';

/**
 * Generic Cache Service untuk master data yang tidak membutuhkan parameter
 * Menghindari multiple API calls untuk data yang jarang berubah
 *
 * Cache akan expired setiap hari pada jam 23:59:59
 *
 * @example
 * // Dalam service yang menggunakan cache:
 * getMenuList(): Observable<ApiModel<any>> {
 *   return this.masterDataCacheService.getCachedData(
 *     'menuList',
 *     () => this.apiService.get(this.service, '/api/v1/menu')
 *   );
 * }
 */
@Injectable({
  providedIn: 'root',
})
export class MasterDataCacheService {
  private caches: Map<string, Observable<any>> = new Map();
  private lastFetchTimes: Map<string, number> = new Map();

  constructor() {}

  /**
   * Get end of day timestamp (23:59:59.999)
   * @returns Timestamp untuk akhir hari ini
   */
  private getEndOfDayTimestamp(): number {
    const now = new Date();
    const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);
    return endOfDay.getTime();
  }

  /**
   * Check if cache is still valid (not expired)
   * Cache expired setiap hari pada jam 23:59:59
   * @param lastFetch - Timestamp terakhir fetch
   * @returns true jika cache masih valid
   */
  private isCacheStillValid(lastFetch: number): boolean {
    const now = Date.now();

    // Jika lastFetch adalah 0, cache tidak valid
    if (lastFetch === 0) {
      return false;
    }

    // Jika sekarang sudah melewati end of day dari lastFetch, cache expired
    const lastFetchDate = new Date(lastFetch);
    const lastFetchEndOfDay = new Date(
      lastFetchDate.getFullYear(),
      lastFetchDate.getMonth(),
      lastFetchDate.getDate(),
      23,
      59,
      59,
      999,
    ).getTime();

    // Cache valid jika sekarang masih di hari yang sama dengan lastFetch
    return now <= lastFetchEndOfDay;
  }

  /**
   * Get cached data or fetch fresh data if cache is expired
   * Cache akan expired setiap hari pada jam 23:59:59
   * @param cacheKey - Unique key untuk cache
   * @param fetchFn - Function untuk fetch data dari API
   * @param forceRefresh - Force refresh cache
   * @returns Observable dengan data
   */
  getCachedData<T>(cacheKey: string, fetchFn: () => Observable<T>, forceRefresh = false): Observable<T> {
    const lastFetch = this.lastFetchTimes.get(cacheKey) || 0;
    const cachedData = this.caches.get(cacheKey);

    // Jika cache masih valid dan tidak force refresh
    if (!forceRefresh && cachedData && this.isCacheStillValid(lastFetch)) {
      const currentTime = new Date();
      const todayEndOfDay = new Date(currentTime.getFullYear(), currentTime.getMonth(), currentTime.getDate(), 23, 59, 59);
      const timeUntilExpiry = todayEndOfDay.getTime() - currentTime.getTime();
      const hoursUntilExpiry = Math.floor(timeUntilExpiry / (1000 * 60 * 60));
      const minutesUntilExpiry = Math.floor((timeUntilExpiry % (1000 * 60 * 60)) / (1000 * 60));

      // tslint:disable-next-line:no-console
      console.log(
        `[MasterDataCache] Using cached data for: ${cacheKey} (expires in ${hoursUntilExpiry}h ${minutesUntilExpiry}m)`,
      );
      return cachedData;
    }

    // Fetch data baru dan cache
    const now = Date.now();
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    // tslint:disable-next-line:no-console
    console.log(
      `[MasterDataCache] Fetching fresh data from API for: ${cacheKey} (will expire at ${endOfDay.toLocaleTimeString()})`,
    );
    this.lastFetchTimes.set(cacheKey, now);

    const data$ = fetchFn().pipe(
      shareReplay(1), // Share hasil ke semua subscriber
    );

    this.caches.set(cacheKey, data$);
    return data$;
  }

  /**
   * Clear specific cache by key
   */
  clearCache(cacheKey: string): void {
    // tslint:disable-next-line:no-console
    console.log(`[MasterDataCache] Cache cleared for: ${cacheKey}`);
    this.caches.delete(cacheKey);
    this.lastFetchTimes.delete(cacheKey);
  }

  /**
   * Clear all caches
   */
  clearAllCaches(): void {
    // tslint:disable-next-line:no-console
    console.log('[MasterDataCache] All caches cleared');
    this.caches.clear();
    this.lastFetchTimes.clear();
  }

  /**
   * Check if cache is valid for specific key
   * Cache valid jika masih di hari yang sama
   */
  isCacheValid(cacheKey: string): boolean {
    const lastFetch = this.lastFetchTimes.get(cacheKey) || 0;
    return this.caches.has(cacheKey) && this.isCacheStillValid(lastFetch);
  }

  /**
   * Get all cache keys
   */
  getCacheKeys(): string[] {
    return Array.from(this.caches.keys());
  }

  /**
   * Get cache statistics
   * Includes time until expiry (end of day)
   */
  getCacheStats(): { key: string; age: number; valid: boolean; expiresAt?: string }[] {
    const now = Date.now();
    return Array.from(this.caches.keys()).map((key) => {
      const lastFetch = this.lastFetchTimes.get(key) || 0;
      const valid = this.isCacheValid(key);

      let expiresAt: string | undefined;
      if (valid && lastFetch > 0) {
        const lastFetchDate = new Date(lastFetch);
        const endOfDay = new Date(
          lastFetchDate.getFullYear(),
          lastFetchDate.getMonth(),
          lastFetchDate.getDate(),
          23,
          59,
          59,
          999,
        );
        expiresAt = endOfDay.toLocaleString();
      }

      return {
        key,
        age: now - lastFetch,
        valid,
        expiresAt,
      };
    });
  }
}
