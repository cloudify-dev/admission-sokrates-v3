import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { shareReplay } from 'rxjs/operators';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root',
})
export class ProvinceCacheService {
  private provinceCache$: Observable<any> | null = null;
  private cacheExpiry = 5 * 60 * 1000; // 5 menit
  private lastFetch = 0;

  constructor(private generalService: GeneralService) {}

  getProvinces(forceRefresh = false): Observable<any> {
    const now = Date.now();

    if (!forceRefresh && this.provinceCache$ && now - this.lastFetch < this.cacheExpiry) {
      // tslint:disable-next-line:no-console
      console.log('[ProvinceCache] Using cached data');
      return this.provinceCache$;
    }

    // tslint:disable-next-line:no-console
    console.log('[ProvinceCache] Fetching fresh data from API');
    this.lastFetch = now;
    this.provinceCache$ = this.generalService.getProvinces().pipe(shareReplay(1));

    return this.provinceCache$;
  }

  clearCache(): void {
    // tslint:disable-next-line:no-console
    console.log('[ProvinceCache] Cache cleared');
    this.provinceCache$ = null;
    this.lastFetch = 0;
  }
}
