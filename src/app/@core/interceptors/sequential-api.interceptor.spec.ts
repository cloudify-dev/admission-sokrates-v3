import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { HTTP_INTERCEPTORS, HttpClient } from '@angular/common/http';
import { SequentialApiInterceptor } from './sequential-api.interceptor';
import { LocalStorageService } from '../utils/local-storage.service';
import { ConfigService } from '../utils/config.service';
import { of } from 'rxjs';

describe('SequentialApiInterceptor - Token Validation', () => {
  let httpClient: HttpClient;
  let httpMock: HttpTestingController;
  let localStorageService: jasmine.SpyObj<LocalStorageService>;
  let interceptor: SequentialApiInterceptor;

  beforeEach(() => {
    // Create spy object for LocalStorageService
    const localStorageServiceSpy = jasmine.createSpyObj('LocalStorageService', ['getItem']);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        SequentialApiInterceptor,
        { provide: LocalStorageService, useValue: localStorageServiceSpy },
        {
          provide: HTTP_INTERCEPTORS,
          useClass: SequentialApiInterceptor,
          multi: true,
        },
      ],
    });

    httpClient = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
    localStorageService = TestBed.inject(LocalStorageService) as jasmine.SpyObj<LocalStorageService>;
    interceptor = TestBed.inject(SequentialApiInterceptor);
  });

  afterEach(() => {
    httpMock.verify();
  });

  describe('Token Availability Check', () => {
    it('should check token availability on initialization', () => {
      expect(localStorageService.getItem).toHaveBeenCalledWith(ConfigService.localStorage.token);
    });

    it('should set isTokenAvailable to true when token exists', (done) => {
      localStorageService.getItem.and.returnValue(of('valid-token-123'));

      interceptor.updateTokenStatus();

      setTimeout(() => {
        expect(interceptor.isTokenCurrentlyAvailable()).toBe(true);
        done();
      }, 100);
    });

    it('should set isTokenAvailable to false when token is empty', (done) => {
      localStorageService.getItem.and.returnValue(of(''));

      interceptor.updateTokenStatus();

      setTimeout(() => {
        expect(interceptor.isTokenCurrentlyAvailable()).toBe(false);
        done();
      }, 100);
    });

    it('should set isTokenAvailable to false when token is null', (done) => {
      localStorageService.getItem.and.returnValue(of(null));

      interceptor.updateTokenStatus();

      setTimeout(() => {
        expect(interceptor.isTokenCurrentlyAvailable()).toBe(false);
        done();
      }, 100);
    });
  });

  describe('Public Endpoints', () => {
    beforeEach(() => {
      // Set token as not available for these tests
      localStorageService.getItem.and.returnValue(of(''));
      interceptor.updateTokenStatus();
    });

    it('should allow /authless/ endpoints without token', (done) => {
      setTimeout(() => {
        httpClient.get('http://api.test/auth-http/v2/authless/verify-mfa').subscribe();

        const req = httpMock.expectOne('http://api.test/auth-http/v2/authless/verify-mfa');
        expect(req.request.method).toBe('GET');
        req.flush({ success: true });
        done();
      }, 100);
    });

    it('should allow /captcha endpoint without token', (done) => {
      setTimeout(() => {
        httpClient.get('http://api.test/auth-http/v2/captcha').subscribe();

        const req = httpMock.expectOne('http://api.test/auth-http/v2/captcha');
        expect(req.request.method).toBe('GET');
        req.flush({ captcha: 'data' });
        done();
      }, 100);
    });

    it('should allow /register/ endpoints without token', (done) => {
      setTimeout(() => {
        httpClient.post('http://api.test/auth-http/v2/register/ppdb', {}).subscribe();

        const req = httpMock.expectOne('http://api.test/auth-http/v2/register/ppdb');
        expect(req.request.method).toBe('POST');
        req.flush({ success: true });
        done();
      }, 100);
    });

    it('should allow /login endpoint without token', (done) => {
      setTimeout(() => {
        httpClient.post('http://api.test/auth-http/v2/login', {}).subscribe();

        const req = httpMock.expectOne('http://api.test/auth-http/v2/login');
        expect(req.request.method).toBe('POST');
        req.flush({ token: 'new-token' });
        done();
      }, 100);
    });
  });

  describe('Authenticated Endpoints', () => {
    it('should block authenticated requests when token is not available', (done) => {
      localStorageService.getItem.and.returnValue(of(''));
      interceptor.updateTokenStatus();

      setTimeout(() => {
        // This request should be blocked
        httpClient.get('http://api.test/admission-http/v1/student/profile').subscribe(
          () => fail('Request should have been blocked'),
          () => {}, // Error is expected
          () => done(), // Complete is called when EMPTY is returned
        );

        // No HTTP request should be made
        httpMock.expectNone('http://api.test/admission-http/v1/student/profile');
        done();
      }, 100);
    });

    it('should allow authenticated requests when token is available', (done) => {
      localStorageService.getItem.and.returnValue(of('valid-token-123'));
      interceptor.updateTokenStatus();

      setTimeout(() => {
        httpClient.get('http://api.test/admission-http/v1/student/profile').subscribe();

        const req = httpMock.expectOne('http://api.test/admission-http/v1/student/profile');
        expect(req.request.method).toBe('GET');
        req.flush({ profile: 'data' });
        done();
      }, 100);
    });
  });

  describe('Special Cases', () => {
    it('should require token for /login/token endpoint', (done) => {
      localStorageService.getItem.and.returnValue(of(''));
      interceptor.updateTokenStatus();

      setTimeout(() => {
        // This request should be blocked even though URL contains /login
        httpClient.post('http://api.test/auth-http/v2/login/token', {}).subscribe(
          () => fail('Request should have been blocked'),
          () => {},
          () => done(),
        );

        httpMock.expectNone('http://api.test/auth-http/v2/login/token');
        done();
      }, 100);
    });
  });

  describe('Public Methods', () => {
    it('should expose updateTokenStatus method', () => {
      expect(typeof interceptor.updateTokenStatus).toBe('function');
    });

    it('should expose isTokenCurrentlyAvailable method', () => {
      expect(typeof interceptor.isTokenCurrentlyAvailable).toBe('function');
    });

    it('should return current token status', () => {
      const status = interceptor.isTokenCurrentlyAvailable();
      expect(typeof status).toBe('boolean');
    });
  });

  describe('Statistics', () => {
    it('should track request statistics', () => {
      const stats = interceptor.getStats();
      expect(stats).toBeDefined();
      expect(stats.totalRequests).toBeDefined();
      expect(stats.completedRequests).toBeDefined();
      expect(stats.failedRequests).toBeDefined();
    });

    it('should reset statistics', () => {
      interceptor.resetStats();
      const stats = interceptor.getStats();
      expect(stats.totalRequests).toBe(0);
      expect(stats.completedRequests).toBe(0);
      expect(stats.failedRequests).toBe(0);
    });
  });
});
