import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { AuthService } from '../api/auth.service';
import { LocalStorageService } from '../utils/local-storage.service';

/**
 * LoginGuard - Simplified version
 *
 * Caching logic has been moved to AuthService.check()
 * This guard now only handles routing logic
 */
@Injectable()
export class LoginGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private localStorageService: LocalStorageService,
    private router: Router,
  ) {}

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    if (next.queryParams['token']) {
      return true;
    }

    // AuthService.check() now handles caching internally
    return this.authService.check('login-guard').pipe(
      map((res) => {
        if (!res || !res.status) {
          return true;
        }
        this.router.navigate(['/pages']);
        return false;
      }),
      catchError((err) => {
        this.authService.clearCheckCache(); // Clear cache on error
        throw err;
      }),
    );
  }
}
