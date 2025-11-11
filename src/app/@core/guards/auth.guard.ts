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

    return this.authService.check().pipe(
      map((res) => {
        if (res && res.status) {
          return true;
        }

        throw throwError('error');
      }),
      catchError((err) => {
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
    return this.authService.check().pipe(
      map((res) => {
        if (res && res.status) {
          return true;
        }

        throw throwError('error');
      }),
      catchError((err) => {
        this.localStorageService.clear();
        this.router.navigate(['/auth/login']);
        throw err;
      }),
    );
  }
}
