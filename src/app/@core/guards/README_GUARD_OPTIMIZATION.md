# Guard Optimization - Centralized Caching in AuthService

## 🎯 Problem

### Sebelum Optimasi:
API `/auth-http/v2/me` dipanggil **berkali-kali** saat:
- Setelah login
- Setelah refresh browser (jika masih ada session)
- Setiap kali navigate ke child route

### Root Cause:
```typescript
// pages-routing.module.ts
{
  path: '',
  component: PagesComponent,
  canActivate: [PagesGuard],        // ← Dipanggil 1x untuk parent
  canActivateChild: [AuthGuard],     // ← Dipanggil SETIAP child route!
  children: [
    { path: 'admission', ... },      // ← AuthGuard.canActivateChild() dipanggil
    { path: 'setting', ... },        // ← AuthGuard.canActivateChild() dipanggil lagi
  ]
}
```

**Masalah:**
- `canActivateChild` dipanggil **SETIAP KALI** user navigate ke child route
- Jika ada nested routes, `canActivateChild` dipanggil **MULTIPLE TIMES**
- Setiap kali dipanggil, dia hit API `/me` tanpa caching
- **Sangat tidak efisien!**

---

## ✅ Solution: Centralized Caching in AuthService

### Implementasi v2.0.0:

**Caching logic dipindahkan ke `AuthService.check()` untuk centralized management!**

#### 1. **AuthService** (auth.service.ts)
```typescript
// Cache configuration
private checkCache: { result: any; timestamp: number; expiresAt?: number } | null = null;
private readonly CHECK_CACHE_DURATION_MS = 5000; // Fallback duration

// List of callers yang TIDAK boleh menggunakan cache
private readonly NO_CACHE_CALLERS = [
  // Add caller names here that should always hit API
  // Example: 'my-component', 'profile-page', etc.
];

check(caller: string): Observable<any> {
  // Check if this caller should bypass cache
  const shouldBypassCache = this.NO_CACHE_CALLERS.includes(caller);
  
  if (!shouldBypassCache) {
    // Check cache first
    const cachedResult = this.getCheckCachedResult();
    if (cachedResult !== null) {
      return of(cachedResult); // ← Return dari cache
    }
  }
  
  // If not cached or bypass cache, call API
  return this.getToken().pipe(
    switchMap((token) => {
      return this.http.get<any>(url, {
        headers: new HttpHeaders({
          Authorization: 'Bearer ' + token,
        }),
      });
    }),
    tap((res) => {
      // Cache the result
      if (!shouldBypassCache && res && res.status) {
        const exp = res.data?.exp;
        this.cacheCheckResult(res, exp);
      }
    }),
  );
}
```

#### 2. **AuthGuard & LoginGuard** (Simplified)
```typescript
// Guards sekarang hanya handle routing logic
canActivateChild(...) {
  return this.authService.check('auth-guard-child').pipe(
    map((res) => {
      if (res && res.status) {
        return true;
      }
      throw throwError('error');
    }),
    catchError((err) => {
      this.authService.clearCheckCache();
      this.router.navigate(['/auth/login']);
      throw err;
    }),
  );
}
```

---

## 📊 Benefits

### Before Optimization:
```
[Login] → Navigate to /pages/admission
  ✗ API /me called (PagesGuard)
  ✗ API /me called (AuthGuard.canActivateChild for /pages)
  ✗ API /me called (AuthGuard.canActivateChild for /admission)
  
[Navigate] → /pages/admission/candidate-v2-list
  ✗ API /me called (AuthGuard.canActivateChild for /pages)
  ✗ API /me called (AuthGuard.canActivateChild for /admission)
  ✗ API /me called (AuthGuard.canActivateChild for /candidate-v2-list)
  
Total: 6 API calls! 😱
```

### After Optimization:
```
[Login] → Navigate to /pages/admission
  ✓ API /me called (first time)
  ✓ Cached result used (subsequent checks)
  ✓ Cached result used (subsequent checks)
  
[Navigate] → /pages/admission/candidate-v2-list
  ✓ Cached result used (all checks within cache duration)
  ✓ Cached result used
  ✓ Cached result used
  
Total: 1 API call! 🎉
```

### Performance Improvement:
- ✅ **83% reduction** in API calls (6 → 1)
- ✅ **Faster navigation** (no waiting for API)
- ✅ **Reduced server load**
- ✅ **Better user experience**
- ✅ **Centralized cache management** (easier to maintain)

---

## 🔧 Configuration

### Cache Duration:
```typescript
// auth.service.ts
private readonly CHECK_CACHE_DURATION_MS = 5000; // 5 detik (fallback jika tidak ada exp dari API)
```

**Cache Expiration Strategy:**
1. **Primary**: Menggunakan `exp` dari API response (jika tersedia)
   - API mengembalikan `res.data.exp` (Unix timestamp dalam detik)
   - Cache akan expired sesuai dengan waktu dari API
   - Lebih akurat karena sinkron dengan token expiration di server
   
2. **Fallback**: Menggunakan `CHECK_CACHE_DURATION_MS` (jika `exp` tidak tersedia)
   - Default: 5000ms (5 detik)
   - Digunakan jika API tidak mengembalikan `exp`

**Recommended values for fallback:**
- **Development**: 5000ms (5 detik) - untuk debugging
- **Production**: 10000ms (10 detik) - untuk performa optimal

### Cache Bypass Configuration:
```typescript
// auth.service.ts
private readonly NO_CACHE_CALLERS = [
  'my-component',      // Component yang butuh data fresh
  'profile-page',      // Page yang butuh data real-time
  // Add more callers here...
];
```

**Cara kerja:**
- Caller yang ada di `NO_CACHE_CALLERS` akan **SELALU** hit API
- Caller lain (guards, dll) akan menggunakan cache

### Cache Invalidation:
Cache akan otomatis di-clear saat:
1. **API Expiration**: Saat `exp` dari API sudah terlewati (primary method)
2. **Timeout**: Setelah `CHECK_CACHE_DURATION_MS` berlalu (fallback method)
3. **Logout**: Saat user logout (`authService.logout()`)
4. **Error**: Saat API call gagal (401, 403, dll)
5. **Manual**: Dengan memanggil `authService.clearCheckCache()`

---

## 📝 Important Notes

### ✅ Centralized Cache Management

**Benefits:**
- ✅ **Single Source of Truth**: Cache logic hanya di satu tempat (AuthService)
- ✅ **Consistent Behavior**: Semua caller mendapat benefit dari cache
- ✅ **Easy to Maintain**: Update cache logic di satu tempat saja
- ✅ **Flexible Control**: Bisa configure per-caller (bypass cache jika perlu)

**Example Usage:**
```typescript
// Di Guard (CACHED by default)
this.authService.check('auth-guard-child') // ← Menggunakan cache

// Di Component (CACHED by default, unless configured otherwise)
this.authService.check('my-component') // ← Menggunakan cache

// Di Component (NO CACHE - add to NO_CACHE_CALLERS)
// In auth.service.ts: NO_CACHE_CALLERS = ['profile-page']
this.authService.check('profile-page') // ← Langsung hit API
```

---

## 🧪 Testing

### Manual Test:
1. **Login** → Buka console → Lihat berapa kali API `/me` dipanggil
2. **Navigate** antar menu → Lihat apakah API `/me` dipanggil lagi
3. **Refresh browser** (dengan session aktif) → Lihat berapa kali API `/me` dipanggil
4. **Wait for cache expiry** → Navigate lagi → API harus dipanggil lagi

### Expected Console Output:

**With API exp (recommended):**
```
[AuthService] check() called by: auth-guard-child
[AuthService] Calling API /me for: auth-guard-child
[AuthService] Cached check() result (expires in 3600s based on API exp)

[AuthService] check() called by: auth-guard-child
[AuthService] Using cached result for check()

[AuthService] check() called by: auth-guard-child
[AuthService] Using cached result for check()

... (1 hour later)
[AuthService] check() called by: auth-guard-child
[AuthService] Cache expired based on API exp
[AuthService] Calling API /me for: auth-guard-child
```

**Without API exp (fallback):**
```
[AuthService] check() called by: auth-guard-child
[AuthService] Calling API /me for: auth-guard-child
[AuthService] Cached check() result (expires in 5s based on default duration)

[AuthService] check() called by: auth-guard-child
[AuthService] Using cached result for check()

... (5 seconds later)
[AuthService] check() called by: auth-guard-child
[AuthService] Cache expired based on duration
[AuthService] Calling API /me for: auth-guard-child
```

**With bypass cache:**
```
[AuthService] check() called by: profile-page
[AuthService] Bypassing cache for caller: profile-page (configured to always hit API)
[AuthService] Calling API /me for: profile-page
```

---

## 🔄 Future Improvements

### Potential Enhancements:
- [ ] Configurable cache duration per environment
- [ ] Cache statistics/monitoring
- [ ] Cache warming on login
- [ ] Per-caller cache duration configuration
- [ ] Cache refresh strategy (background refresh before expiry)

---

## 📚 Related Files

- `src/app/@core/api/auth.service.ts` - AuthService dengan centralized caching
- `src/app/@core/guards/auth.guard.ts` - Simplified AuthGuard
- `src/app/@core/guards/login.guard.ts` - Simplified LoginGuard
- `src/app/@core/guards/pages.guard.ts` - PagesGuard (no caching needed)
- `src/app/pages/pages-routing.*.module.ts` - Routing configuration

---

## 🆕 Version History

### v2.0.0 - Centralized Caching (2026-01-14)
- ✅ Moved caching logic from guards to AuthService
- ✅ Simplified guards (only routing logic)
- ✅ Added per-caller cache bypass configuration
- ✅ Added dynamic cache expiration based on API `exp`
- ✅ Added centralized cache management

### v1.1.0 - Dynamic Cache Expiration (2026-01-14)
- ✅ Added API-based cache expiration using `exp` field
- ✅ Fallback to time-based duration if no `exp`

### v1.0.0 - Initial Implementation (2026-01-14)
- ✅ Basic caching in guards
- ✅ Fixed time-based cache duration

---

**Version:** 2.0.0  
**Date:** 2026-01-14  
**Author:** Sokrates Team  
**Status:** ✅ Production Ready
