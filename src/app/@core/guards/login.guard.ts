import {Injectable} from '@angular/core';
import {
  CanActivate,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  UrlTree,
  Router,
} from '@angular/router';
import {Observable, throwError} from 'rxjs';
import {catchError, map} from 'rxjs/operators';
import {AuthService} from '../api/auth.service';
import {LocalStorageService} from '../utils/local-storage.service';

@Injectable()
export class LoginGuard implements CanActivate {

  constructor(
    private authService: AuthService,
    private localStorageService: LocalStorageService,
    private router: Router,
  ) {
  }

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {

    if (next.queryParams['token']) {
      return true;
    }

    return this.authService.check()
      .pipe(
        map(
          res => {
            if (!res || !res.status) {
              return true;
            }
            this.router.navigate(['/pages']);
            return false;
          },
        ),
        catchError(err => {
          throw err;
        }),
      );
  }
}
