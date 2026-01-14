import { Injectable } from '@angular/core';
import {
  CanActivate,
  CanActivateChild,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  UrlTree,
  Router,
  ActivatedRoute,
} from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { AuthService } from '../api/auth.service';
import { LocalStorageService } from '../utils/local-storage.service';

/**
 * AuthGuard - Simplified version
 *
 * Caching logic has been moved to AuthService.check()
 * This guard now only handles routing logic
 */
@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivateChild {
  constructor(
    private authService: AuthService,
    private router: Router,
    private localStorageService: LocalStorageService,
    private route: ActivatedRoute,
  ) {}

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    if (next.queryParams['token']) {
      return true;
    }

    // AuthService.check() now handles caching internally
    return this.authService.check('auth-guard').pipe(
      map((res) => {
        if (res && res.status) {
          return true;
        }

        throw throwError('error');
      }),
      catchError((err) => {
        this.authService.clearCheckCache(); // Clear cache on error
        this.localStorageService.clear();
        this.router.navigate(['/auth/login']);
        throw err;
      }),
    );
  }

  canActivateChild(
    childRoute: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    // AuthService.check() now handles caching internally
    return this.authService.check('auth-guard-child').pipe(
      map((res) => {
        if (res && res.status) {
          return true;
        }

        throw throwError('error');
      }),
      catchError((err) => {
        this.authService.clearCheckCache(); // Clear cache on error
        this.localStorageService.clear();
        this.router.navigate(['/auth/login']);
        throw err;
      }),
    );
  }
}
