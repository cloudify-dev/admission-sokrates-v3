import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { shareReplay } from 'rxjs/operators';
import { AdmissionService } from './admission.service';

/**
 * Service untuk caching data religion
 * Menghindari multiple API calls untuk data yang sama
 */
@Injectable({
  providedIn: 'root',
})
export class ReligionCacheService {
  private religionCache$: Observable<any> | null = null;
  private cacheExpiry = 5 * 60 * 1000; // 5 menit
  private lastFetch = 0;

  constructor(private admissionService: AdmissionService) {}

  /**
   * Get religions dengan caching
   * @param forceRefresh - Force refresh cache
   * @returns Observable dengan data religions
   */
  getReligions(forceRefresh = false): Observable<any> {
    const now = Date.now();

    // Jika cache masih valid dan tidak force refresh
    if (!forceRefresh && this.religionCache$ && now - this.lastFetch < this.cacheExpiry) {
      // tslint:disable-next-line:no-console
      console.log('[ReligionCache] Using cached data');
      return this.religionCache$;
    }

    // Fetch data baru dan cache
    // tslint:disable-next-line:no-console
    console.log('[ReligionCache] Fetching fresh data from API');
    this.lastFetch = now;
    this.religionCache$ = this.admissionService.getReligions().pipe(
      shareReplay(1), // Share hasil ke semua subscriber
    );

    return this.religionCache$;
  }

  /**
   * Clear cache manually
   */
  clearCache(): void {
    // tslint:disable-next-line:no-console
    console.log('[ReligionCache] Cache cleared');
    this.religionCache$ = null;
    this.lastFetch = 0;
  }

  /**
   * Check if cache is valid
   */
  isCacheValid(): boolean {
    const now = Date.now();
    return this.religionCache$ !== null && now - this.lastFetch < this.cacheExpiry;
  }
}
