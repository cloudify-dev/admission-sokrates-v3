import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { shareReplay } from 'rxjs/operators';
import { AdmissionService } from './admission.service';

@Injectable({
  providedIn: 'root',
})
export class NationalityCacheService {
  private nationalityCache$: Observable<any> | null = null;
  private cacheExpiry = 5 * 60 * 1000; // 5 menit
  private lastFetch = 0;

  constructor(private admissionService: AdmissionService) {}

  getNationalities(forceRefresh = false): Observable<any> {
    const now = Date.now();

    if (!forceRefresh && this.nationalityCache$ && now - this.lastFetch < this.cacheExpiry) {
      // tslint:disable-next-line:no-console
      console.log('[NationalityCache] Using cached data');
      return this.nationalityCache$;
    }

    // tslint:disable-next-line:no-console
    console.log('[NationalityCache] Fetching fresh data from API');
    this.lastFetch = now;
    this.nationalityCache$ = this.admissionService.getNationalities().pipe(shareReplay(1));

    return this.nationalityCache$;
  }

  clearCache(): void {
    // tslint:disable-next-line:no-console
    console.log('[NationalityCache] Cache cleared');
    this.nationalityCache$ = null;
    this.lastFetch = 0;
  }
}
