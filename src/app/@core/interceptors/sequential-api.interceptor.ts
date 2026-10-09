// tslint:disable:no-console
import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpResponse,
  HttpErrorResponse,
} from '@angular/common/http';
import { Observable, Subject, throwError, timer, EMPTY } from 'rxjs';
import { concatMap, tap, catchError, finalize, retryWhen, mergeMap } from 'rxjs/operators';
import { LocalStorageService } from '../utils/local-storage.service';
import { ConfigService } from '../utils/config.service';

interface QueuedRequest {
  request: HttpRequest<any>;
  handler: HttpHandler;
  subject: Subject<HttpEvent<any>>;
  retryCount?: number;
}

/**
 * Sequential API Interceptor
 *
 * Ensures ALL HTTP requests are executed sequentially (one at a time).
 * This prevents race conditions and intermittent issues caused by concurrent API calls.
 *
 * How it works:
 * 1. All HTTP requests are queued in a single queue
 * 2. Requests are processed one by one using RxJS concatMap
 * 3. Next request only starts after previous one completes (success or error)
 * 4. Validates bearer token availability before allowing authenticated requests
 *
 * Token Validation Feature:
 * - Checks if bearer token is available in localStorage on initialization
 * - Blocks API requests that require authentication if token is not available
 * - Displays console.warn for blocked requests with detailed information
 * - Allows public endpoints (login, register, captcha, etc.) without token
 * - Prevents unauthorized API calls when website is first opened
 *
 * Performance Impact:
 * - Requests will take longer overall since they run sequentially
 * - But ensures data consistency and prevents race conditions
 *
 * @author Sokrates Team
 * @date 2025-01-08
 * @updated 2026-01-13 - Added bearer token validation
 * @updated 2026-01-19 - Fixed queue blocking issue: errors no longer stop subsequent requests
 */
@Injectable()
export class SequentialApiInterceptor implements HttpInterceptor {
  // Single queue for ALL HTTP requests
  private requestQueue$ = new Subject<QueuedRequest>();

  // Statistics for monitoring
  private stats = {
    totalRequests: 0,
    completedRequests: 0,
    failedRequests: 0,
    queuedRequests: 0,
    retriedRequests: 0,
  };

  // Retry configuration
  private readonly MAX_RETRIES = 2;
  private readonly RETRY_DELAY_MS = 1000; // 1 second delay between retries

  // Token validation configuration
  private readonly TOKEN_VERIFICATION_DELAY_MS = 500; // Delay for token verification after login
  private readonly TOKEN_RETRY_DELAY_MS = 500; // Delay before retrying token check

  // Duplicate request detection configuration
  private readonly ENABLE_DUPLICATE_DETECTION = false; // Set to false to disable duplicate detection (TEMPORARILY DISABLED)
  private readonly DUPLICATE_TIME_WINDOW_MS = 1000; // Time window to check for duplicates (1 second)
  private readonly MAX_DUPLICATE_THRESHOLD = 2; // Max same requests allowed in time window

  // Logging configuration
  private readonly ENABLE_REQUEST_LOGGING = true; // Set to false to disable request logs
  private readonly ENABLE_STATS_LOGGING = false; // Set to true to enable stats logging
  private readonly ENABLE_DEBUG_LOGGING = false; // Set to true to enable debug logs

  // Token validation state
  private isTokenAvailable: boolean = false;
  private tokenCheckInProgress: boolean = false;

  // Duplicate request tracking
  private requestHistory: Map<string, number[]> = new Map();

  // Public endpoints that don't require authentication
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
    '/assets/',
    '/i18n/',
    '/tenant-http',
  ];

  // Login endpoints to monitor for auto token update
  private readonly LOGIN_ENDPOINTS = [
    '/login-admission/customer/auth/login-direct',
    '/login-admission/login/token',
    '/login/token',
    '/login',
    '/authless/verify-mfa',
  ];

  // Endpoints that require token despite containing /login
  private readonly TOKEN_REQUIRED_LOGIN_ENDPOINTS: string[] = [];

  constructor(private localStorageService: LocalStorageService) {
    // Check token availability on initialization
    this.checkTokenAvailability();
    // Setup queue processor - processes requests sequentially
    this.requestQueue$
      .pipe(
        concatMap((queuedReq: QueuedRequest) => {
          this.stats.queuedRequests--;
          const currentRetry = queuedReq.retryCount || 0;

          // Log request start (for debugging)
          this.logRequest('START', queuedReq.request, undefined, undefined, currentRetry);

          // Execute the actual HTTP request with retry logic
          return queuedReq.handler.handle(queuedReq.request).pipe(
            // Retry logic: retry up to MAX_RETRIES times with delay
            retryWhen((errors) =>
              errors.pipe(
                mergeMap((error: HttpErrorResponse, index) => {
                  const retryAttempt = index + 1;

                  // Check if we should retry
                  if (retryAttempt <= this.MAX_RETRIES && this.shouldRetry(error)) {
                    this.stats.retriedRequests++;
                    this.logRequest('RETRY', queuedReq.request, error.status, error.message, retryAttempt);

                    // Wait before retrying
                    return timer(this.RETRY_DELAY_MS);
                  }

                  // Max retries reached or error is not retryable, throw error
                  return throwError(() => error);
                }),
              ),
            ),
            tap({
              next: (event: HttpEvent<any>) => {
                // Forward response to the original observer
                queuedReq.subject.next(event);

                // Log successful response
                if (event instanceof HttpResponse) {
                  this.stats.completedRequests++;
                  this.logRequest('SUCCESS', queuedReq.request, event.status, undefined, currentRetry);

                  // Auto-update token status after successful login
                  this.checkLoginResponse(queuedReq.request, event);
                }
              },
              error: (error: HttpErrorResponse) => {
                // Log final error (after all retries)
                this.stats.failedRequests++;
                this.logRequest('ERROR', queuedReq.request, error.status, error.message, currentRetry);

                // Forward error to the original observer
                queuedReq.subject.error(error);
              },
              complete: () => {
                // Complete the original observer
                queuedReq.subject.complete();
              },
            }),
            catchError((error) => {
              // Ensure error is forwarded to the original observer
              queuedReq.subject.error(error);
              // Return EMPTY instead of throwError to allow queue to continue processing
              // This ensures that even if one request fails, subsequent requests can still be processed
              return EMPTY;
            }),
            finalize(() => {
              // Log queue statistics
              this.logStats();
            }),
          );
        }),
      )
      .subscribe();
  }

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Only intercept API calls, not assets or other resources
    if (!this.shouldIntercept(request)) {
      // Let non-API requests pass through without queueing
      return next.handle(request);
    }

    // Check for duplicate requests (TEMPORARILY DISABLED)
    // if (this.ENABLE_DUPLICATE_DETECTION && this.isDuplicateRequest(request)) {
    //   this.logDuplicateRequest(request);
    //   // Return throwError instead of EMPTY to properly handle the cancellation
    //   return throwError(() => new Error('Duplicate request cancelled'));
    // }

    // Check if request requires bearer token
    if (this.requiresBearerToken(request)) {
      // Check if token is available in real-time (synchronous check)
      const tokenAvailable = this.checkTokenAvailabilitySync();

      if (!tokenAvailable) {
        this.logBlockedRequest(request, 'Bearer token not available');
        // Return throwError instead of EMPTY to properly handle the cancellation
        return throwError(() => new Error('Request blocked: Bearer token not available'));
      }
    }

    // Track this request for duplicate detection (TEMPORARILY DISABLED)
    // if (this.ENABLE_DUPLICATE_DETECTION) {
    //   this.trackRequest(request);
    // }

    // Increment statistics
    this.stats.totalRequests++;
    this.stats.queuedRequests++;

    // Create a subject to return to the caller
    const subject = new Subject<HttpEvent<any>>();

    // Add request to queue
    this.requestQueue$.next({
      request,
      handler: next,
      subject,
    });

    // Return observable that will emit when request is processed
    return subject.asObservable();
  }

  /**
   * Check if response is from login endpoint and update token status
   * This auto-detects successful login and refreshes token availability
   */
  private checkLoginResponse(request: HttpRequest<any>, response: HttpResponse<any>): void {
    if (!this.isLoginEndpoint(request.url) || response.status !== 200) {
      return;
    }

    const tokenValue = this.extractTokenFromResponse(response.body);

    if (tokenValue) {
      const endpoint = this.getShortUrl(request.url);
      this.debugLog('Login response detected:', response);
      this.debugLog('Has token in response:', tokenValue);
      this.debugLog('Endpoint:', endpoint);

      // IMMEDIATELY set token as available (optimistic update)
      this.isTokenAvailable = true;

      console.log(
        `%c[API Queue] Auto-Update (Immediate)`,
        'color: #4CAF50; font-weight: bold',
        `\n  ✓ Login/Auth detected: ${endpoint}`,
        '\n  Token status updated IMMEDIATELY',
        '\n  Token is now available for authenticated requests',
      );

      // Verify token is actually saved (async confirmation)
      this.verifyTokenAfterLogin();
    }
  }

  /**
   * Check if URL is a login endpoint
   */
  private isLoginEndpoint(url: string): boolean {
    const lowerUrl = url.toLowerCase();
    return this.LOGIN_ENDPOINTS.some((pattern) => lowerUrl.includes(pattern));
  }

  /**
   * Extract token from response body (supports multiple formats)
   */
  private extractTokenFromResponse(body: any): string | null {
    if (!body) return null;

    return (
      body.token ||
      body.data?.token ||
      body.data?.token_next ||
      body.result?.data?.token_next ||
      body.access_token ||
      body.data?.access_token ||
      null
    );
  }

  /**
   * Verify token is saved to localStorage after login
   */
  private verifyTokenAfterLogin(): void {
    setTimeout(() => {
      this.debugLog('Verifying token availability...');

      this.localStorageService.getItem(ConfigService.localStorage.token).subscribe(
        (token) => {
          this.debugLog('Token from LocalStorageService (verification):', token);

          if (!this.isTokenValid(token)) {
            console.warn('[API Queue] Token verification failed, will retry...');
            setTimeout(() => this.checkTokenAvailability(), this.TOKEN_RETRY_DELAY_MS);
          } else {
            this.debugLog('✓ Token verified successfully');
          }
        },
        (error) => {
          console.error('[API Queue] Error verifying token after login:', error);
        },
      );
    }, this.TOKEN_VERIFICATION_DELAY_MS);
  }

  /**
   * Validate if token value is valid
   */
  private isTokenValid(token: any): boolean {
    return !!token && token !== '' && token !== 'null' && token !== 'undefined';
  }

  /**
   * Debug log (only logs if debug logging is enabled)
   */
  private debugLog(...args: any[]): void {
    if (this.ENABLE_DEBUG_LOGGING) {
      console.log(...args);
    }
  }

  /**
   * Generate unique key for request (method + URL + body)
   */
  private getRequestKey(request: HttpRequest<any>): string {
    const method = request.method;
    const url = request.urlWithParams;
    const bodyKey = request.body ? JSON.stringify(request.body) : '';
    return `${method}:${url}:${bodyKey}`;
  }

  /**
   * Check if request is duplicate (same request in time window)
   */
  private isDuplicateRequest(request: HttpRequest<any>): boolean {
    const requestKey = this.getRequestKey(request);
    const now = Date.now();
    const timestamps = this.requestHistory.get(requestKey) || [];

    // Clean up old timestamps outside time window
    const recentTimestamps = timestamps.filter((timestamp) => now - timestamp < this.DUPLICATE_TIME_WINDOW_MS);

    // Check if we've exceeded the threshold
    return recentTimestamps.length >= this.MAX_DUPLICATE_THRESHOLD;
  }

  /**
   * Track request for duplicate detection
   */
  private trackRequest(request: HttpRequest<any>): void {
    const requestKey = this.getRequestKey(request);
    const now = Date.now();
    const timestamps = this.requestHistory.get(requestKey) || [];

    // Add current timestamp
    timestamps.push(now);

    // Clean up old timestamps
    const recentTimestamps = timestamps.filter((timestamp) => now - timestamp < this.DUPLICATE_TIME_WINDOW_MS);

    this.requestHistory.set(requestKey, recentTimestamps);

    // Periodically clean up the entire history map to prevent memory leaks
    this.cleanupRequestHistory();
  }

  /**
   * Clean up old entries from request history
   */
  private cleanupRequestHistory(): void {
    const now = Date.now();

    // Only cleanup every 100 requests to avoid overhead
    if (this.stats.totalRequests % 100 === 0) {
      for (const [key, timestamps] of this.requestHistory.entries()) {
        const recentTimestamps = timestamps.filter((timestamp) => now - timestamp < this.DUPLICATE_TIME_WINDOW_MS);

        if (recentTimestamps.length === 0) {
          this.requestHistory.delete(key);
        } else {
          this.requestHistory.set(key, recentTimestamps);
        }
      }
    }
  }

  /**
   * Log duplicate request warning
   */
  private logDuplicateRequest(request: HttpRequest<any>): void {
    const timestamp = new Date().toISOString();
    const method = request.method;
    const url = this.getShortUrl(request.url);

    console.warn(
      `%c[API Queue] ${timestamp}`,
      'color: #FF9800; font-weight: bold',
      `\n  ⚠ DUPLICATE: ${method} ${url}`,
      `\n  Reason: Same request detected ${this.MAX_DUPLICATE_THRESHOLD}+ times within ${this.DUPLICATE_TIME_WINDOW_MS}ms`,
      `\n  Action: Request has been cancelled to prevent redundant API calls`,
      `\n  Tip: Check your code for unnecessary duplicate requests or rapid button clicks`,
    );
  }

  /**
   * Log blocked request warning
   */
  private logBlockedRequest(request: HttpRequest<any>, reason: string): void {
    const timestamp = new Date().toISOString();
    const method = request.method;
    const url = this.getShortUrl(request.url);

    console.warn(
      `%c[API Queue] ${timestamp}`,
      'color: #FF5722; font-weight: bold',
      `\n  ⚠ BLOCKED: ${method} ${url}`,
      `\n  Reason: ${reason}`,
      `\n  Action: Request has been cancelled to prevent unauthorized API call`,
      `\n  Tip: Ensure user is logged in before making authenticated requests`,
    );
  }

  /**
   * Check if bearer token is available in localStorage
   * Returns cached status for performance (updated by checkTokenAvailability)
   */
  private checkTokenAvailabilitySync(): boolean {
    // Return cached status
    // This is updated by checkTokenAvailability() and checkLoginResponse()
    return this.isTokenAvailable;
  }

  /**
   * Check if bearer token is available in localStorage (Async - for initialization)
   */
  private checkTokenAvailability(): void {
    if (this.tokenCheckInProgress) {
      return;
    }

    this.tokenCheckInProgress = true;

    this.localStorageService.getItem(ConfigService.localStorage.token).subscribe(
      (token) => {
        this.isTokenAvailable = this.isTokenValid(token);
        this.tokenCheckInProgress = false;
        this.logTokenStatus();
      },
      (error) => {
        this.isTokenAvailable = false;
        this.tokenCheckInProgress = false;
        console.error('[API Queue] Error checking token availability:', error);
      },
    );
  }

  /**
   * Log token status
   */
  private logTokenStatus(): void {
    if (this.isTokenAvailable) {
      console.log(
        `%c[API Queue] Token Status`,
        'color: #4CAF50; font-weight: bold',
        '\n  ✓ Bearer token is available',
        '\n  Authenticated API requests are allowed',
      );
    } else {
      console.log(
        `%c[API Queue] Token Status`,
        'color: #FF9800; font-weight: bold',
        '\n  ⚠ Bearer token is NOT available',
        '\n  Only public API requests are allowed',
      );
    }
  }

  /**
   * Determine if request requires bearer token
   * Returns true if the request needs authentication
   */
  private requiresBearerToken(request: HttpRequest<any>): boolean {
    const url = request.url.toLowerCase();

    // Check if URL matches any public endpoint
    const isPublicEndpoint = this.PUBLIC_ENDPOINTS.some((pattern) => url.includes(pattern));

    // Special case: endpoints that contain /login but still require token
    const requiresTokenDespiteLogin = this.TOKEN_REQUIRED_LOGIN_ENDPOINTS.some((pattern) => url.includes(pattern));

    // If it's a public endpoint and doesn't require token, return false
    if (isPublicEndpoint && !requiresTokenDespiteLogin) {
      return false;
    }

    // All other API calls require bearer token
    return true;
  }

  /**
   * Determine if request should be intercepted and queued
   * Only intercept actual API calls, not assets or other resources
   */
  private shouldIntercept(request: HttpRequest<any>): boolean {
    const url = request.url.toLowerCase();

    // List of API service endpoints to intercept
    // These match the services in @core/api folder
    const apiPatterns = [
      '/admission-http/', // AdmissionService
      '/student-data-http/', // StudentDataService
      '/student-http/', // StudentService
      '/academic-http/', // AcademicService
      '/finance-http/', // FinanceService
      '/personnel-http/', // PersonnelService
      '/asset-http/', // AssetService
      '/attendance-http/', // AttendanceService
      '/library-http/', // LibraryService
      '/extracurricular-http/', // ExtracurricularService
      '/scoring-http/', // ScoringService
      '/report-card-http/', // ReportCardService
      '/schedule-http/', // ScheduleService
      '/store-http/', // StoreService
      '/payment-gateway-http/', // PaymentGatewayService
      '/general-http/', // GeneralService
      '/admin-http/', // AdminService
      '/survey-http/', // SurveyService
      '/setting-http/', // SettingService
      '/information-http/', // InformationService
      '/graduate-http/', // GraduateService
      '/tenant-http/', // TenantService
      '/auth-http/', // AuthService
      '/file-http/', // FileService
      '/notification-http/', // NotificationService
      '/message-http/', // MessageService
      '/upload-http/', // UploadService
      '/school-gallery-http/', // SchoolGalleryService
      '/payment-category-http/', // PaymentCategoryService
      '/store-new-http/', // StoreNewService
    ];

    // Check if URL contains any API pattern
    const isApiCall = apiPatterns.some((pattern) => url.includes(pattern));

    // Exclude these patterns (assets, config files, etc.)
    const excludePatterns = [
      '/assets/',
      '/i18n/',
      '.json',
      '.js',
      '.css',
      '.html',
      '.svg',
      '.png',
      '.jpg',
      '.jpeg',
      '.gif',
      '.woff',
      '.woff2',
      '.ttf',
      '.eot',
      'ngsw-worker',
      'manifest.json',
    ];

    // Check if URL should be excluded
    const shouldExclude = excludePatterns.some((pattern) => url.includes(pattern));

    // Intercept only if it's an API call and not in exclude list
    return isApiCall && !shouldExclude;
  }

  /**
   * Determine if error should be retried
   * Retry on network errors and 5xx server errors
   * Don't retry on 4xx client errors (bad request, unauthorized, etc.)
   */
  private shouldRetry(error: HttpErrorResponse): boolean {
    // Retry on network errors (status 0)
    if (error.status === 0) {
      return true;
    }

    // Retry on server errors (5xx)
    if (error.status >= 500 && error.status < 600) {
      return true;
    }

    // Don't retry on client errors (4xx)
    // 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, etc.
    return false;
  }

  /**
   * Log request details (for debugging)
   */
  private logRequest(
    status: 'START' | 'SUCCESS' | 'ERROR' | 'RETRY',
    request: HttpRequest<any>,
    statusCode?: number,
    errorMessage?: string,
    retryCount?: number,
  ): void {
    if (!this.ENABLE_REQUEST_LOGGING) return;

    const timestamp = new Date().toISOString();
    const method = request.method;
    const url = this.getShortUrl(request.url);

    const retryInfo = retryCount ? ` (Retry ${retryCount}/${this.MAX_RETRIES})` : '';

    switch (status) {
      // case 'START':
      //   console.log(
      //     `%c[API Queue] ${timestamp}`,
      //     'color: #2196F3; font-weight: bold',
      //     `\n  ➤ ${method} ${url}${retryInfo}`,
      //     `\n  Queue: ${this.stats.queuedRequests} pending`,
      //   );
      //   break;
      // case 'SUCCESS':
      //   console.log(
      //     `%c[API Queue] ${timestamp}`,
      //     'color: #4CAF50; font-weight: bold',
      //     `\n  ✓ ${method} ${url}${retryInfo}`,
      //     `\n  Status: ${statusCode}`,
      //     `\n  Queue: ${this.stats.queuedRequests} pending`,
      //   );
      //   break;
      case 'RETRY':
        console.warn(
          `%c[API Queue] ${timestamp}`,
          'color: #FF9800; font-weight: bold',
          `\n  ↻ ${method} ${url} - Retrying (${retryCount}/${this.MAX_RETRIES})`,
          `\n  Status: ${statusCode}`,
          `\n  Error: ${errorMessage}`,
          `\n  Waiting ${this.RETRY_DELAY_MS}ms before retry...`,
        );
        break;
      case 'ERROR':
        console.error(
          `%c[API Queue] ${timestamp}`,
          'color: #F44336; font-weight: bold',
          `\n  ✗ ${method} ${url}${retryInfo}`,
          `\n  Status: ${statusCode}`,
          `\n  Error: ${errorMessage}`,
          `\n  Queue: ${this.stats.queuedRequests} pending`,
          retryCount ? `\n  Failed after ${retryCount} retries` : '',
        );
        break;
    }
  }

  /**
   * Log queue statistics
   */
  private logStats(): void {
    if (!this.ENABLE_STATS_LOGGING) return;

    // console.log(
    //   `%c[API Queue Stats]`,
    //   'color: #9C27B0; font-weight: bold',
    //   `\n  Total: ${this.stats.totalRequests}`,
    //   `\n  Completed: ${this.stats.completedRequests}`,
    //   `\n  Failed: ${this.stats.failedRequests}`,
    //   `\n  Retried: ${this.stats.retriedRequests}`,
    //   `\n  Queued: ${this.stats.queuedRequests}`,
    // );
  }

  /**
   * Get shortened URL for logging (remove base URL)
   */
  private getShortUrl(fullUrl: string): string {
    try {
      const url = new URL(fullUrl);
      return url.pathname + url.search;
    } catch {
      return fullUrl;
    }
  }

  /**
   * Get current queue statistics (for monitoring)
   */
  public getStats() {
    return { ...this.stats };
  }

  /**
   * Reset statistics (useful for testing)
   */
  public resetStats(): void {
    this.stats = {
      totalRequests: 0,
      completedRequests: 0,
      failedRequests: 0,
      queuedRequests: 0,
      retriedRequests: 0,
    };
  }

  /**
   * Manually update token availability status
   * Call this method after user login or logout
   */
  public updateTokenStatus(): void {
    this.checkTokenAvailability();
  }

  /**
   * Get current token availability status
   */
  public isTokenCurrentlyAvailable(): boolean {
    return this.isTokenAvailable;
  }
}
