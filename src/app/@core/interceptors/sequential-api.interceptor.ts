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
import { Observable, Subject, throwError, timer } from 'rxjs';
import { concatMap, tap, catchError, finalize, retryWhen, mergeMap } from 'rxjs/operators';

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
 *
 * Performance Impact:
 * - Requests will take longer overall since they run sequentially
 * - But ensures data consistency and prevents race conditions
 *
 * @author Sokrates Team
 * @date 2025-01-08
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

  constructor() {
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
              // Ensure error is forwarded
              queuedReq.subject.error(error);
              return throwError(() => error);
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
   * Set to false in production if you don't want console logs
   */
  private logRequest(
    status: 'START' | 'SUCCESS' | 'ERROR' | 'RETRY',
    request: HttpRequest<any>,
    statusCode?: number,
    errorMessage?: string,
    retryCount?: number,
  ): void {
    const enableLogging = true; // Set to false to disable logs

    if (!enableLogging) return;

    const timestamp = new Date().toISOString();
    const method = request.method;
    const url = this.getShortUrl(request.url);

    const retryInfo = retryCount ? ` (Retry ${retryCount}/${this.MAX_RETRIES})` : '';

    switch (status) {
      case 'START':
        console.log(
          `%c[API Queue] ${timestamp}`,
          'color: #2196F3; font-weight: bold',
          `\n  ➤ ${method} ${url}${retryInfo}`,
          `\n  Queue: ${this.stats.queuedRequests} pending`,
        );
        break;
      case 'SUCCESS':
        console.log(
          `%c[API Queue] ${timestamp}`,
          'color: #4CAF50; font-weight: bold',
          `\n  ✓ ${method} ${url}${retryInfo}`,
          `\n  Status: ${statusCode}`,
          `\n  Queue: ${this.stats.queuedRequests} pending`,
        );
        break;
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
    const enableStatsLogging = false; // Set to true to enable stats logging

    if (!enableStatsLogging) return;

    console.log(
      `%c[API Queue Stats]`,
      'color: #9C27B0; font-weight: bold',
      `\n  Total: ${this.stats.totalRequests}`,
      `\n  Completed: ${this.stats.completedRequests}`,
      `\n  Failed: ${this.stats.failedRequests}`,
      `\n  Retried: ${this.stats.retriedRequests}`,
      `\n  Queued: ${this.stats.queuedRequests}`,
    );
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
}
