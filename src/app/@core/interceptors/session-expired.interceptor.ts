import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpErrorResponse } from '@angular/common/http';
import { Observable, from } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { AuthService } from '../api/auth.service';
import { environment } from '../../../environments/environment';

/**
 * Detects a 401 response from either the admission (microservice) token
 * or the monolith token and forces logout with a session-expired notice,
 * since either token expiring independently means the session is no longer valid.
 */
@Injectable()
export class SessionExpiredInterceptor implements HttpInterceptor {
  private readonly PUBLIC_ENDPOINTS = [
    '/authless/',
    '/captcha',
    '/validate-captcha',
    '/register/',
    '/check-email',
    '/email/send-verification',
    '/email/resend-verification',
    '/login-admission/customer/auth/login-direct',
    '/login-admission/login/token',
    '/login/token',
    '/login-by-token',
  ];

  constructor(private authService: AuthService) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const url = request.url.toLowerCase();
    const isPublicEndpoint = this.PUBLIC_ENDPOINTS.some((pattern) => url.includes(pattern));

    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        if (!isPublicEndpoint && error.status === 401) {
          return from(this.authService.getToken().toPromise()).pipe(
            switchMap((token) => {
              // Don't kick out local dummy sessions when real APIs return 401
              if (!(environment.local && this.authService.isDummyLocalSession(token))) {
                this.authService.forceLogoutSessionExpired();
              }
              throw error;
            }),
          );
        }
        throw error;
      }),
    );
  }
}
