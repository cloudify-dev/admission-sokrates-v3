import {Injectable} from '@angular/core';
import {
  ActivatedRoute,
  ActivatedRouteSnapshot,
  CanActivate,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import {Observable} from 'rxjs';
import {AuthService} from '../api/auth.service';
import {LocalStorageService} from '../utils/local-storage.service';
import {ROLE} from '../data/roles';

@Injectable({
  providedIn: 'root',
})
export class PagesGuard implements CanActivate {

  constructor(
    private authService: AuthService,
    private router: Router,
    private localStorageService: LocalStorageService,
    private route: ActivatedRoute,
  ) {
  }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
  ): boolean | UrlTree | Observable<boolean | UrlTree> | Promise<boolean | UrlTree> {

    return new Promise(async (resolve, reject) => {
      try {
        const isSuperAdmin = await this.authService.userIsSuperAdmin;

        if (isSuperAdmin) {
          const resPermission = await this.authService.permissionAll().toPromise();
          this.authService._setUserPermission(true, resPermission.data);
        } else {
          const resPermission = await this.authService.userPermissionGet().toPromise();
          this.authService._setUserPermission(false, resPermission.data);
        }

        const res1 = await this.authService.userRolesAndPermissionGet().toPromise();
        await this.authService.setRolesAndPermissions(res1.data);

        resolve(true);
      } catch (err) {
        this.localStorageService.clear();
        this.router.navigate(['/auth/login']);
        console.error('unauthorized');
      }
    });
  }

}
