# Sequential API Interceptor - Token Validation

## Deskripsi

Interceptor ini telah diperbarui dengan fitur validasi bearer token untuk mencegah API yang membutuhkan autentikasi dipanggil sebelum token tersedia.

## Fitur Utama

### 1. Sequential Request Processing
- Semua HTTP request diproses secara berurutan (satu per satu)
- Mencegah race condition dan masalah yang disebabkan oleh concurrent API calls

### 2. Bearer Token Validation (NEW)
- Mengecek ketersediaan bearer token di localStorage saat interceptor diinisialisasi
- Memblokir API request yang membutuhkan autentikasi jika token tidak tersedia
- Menampilkan warning di console untuk request yang diblokir
- Mengizinkan public endpoints tanpa token

## Cara Kerja

### Inisialisasi
Saat aplikasi pertama kali dibuka:
1. Interceptor mengecek ketersediaan token di localStorage
2. Menampilkan status token di console:
   - ✓ Token tersedia → Authenticated requests diizinkan
   - ⚠ Token tidak tersedia → Hanya public requests diizinkan

### Request Processing
Untuk setiap HTTP request:
1. Cek apakah request adalah API call (bukan asset/static file)
2. Cek apakah request membutuhkan bearer token
3. Jika membutuhkan token tapi token tidak tersedia:
   - Request dibatalkan (tidak dikirim ke server)
   - Warning ditampilkan di console dengan detail:
     - Method dan URL yang diblokir
     - Alasan pemblokiran
     - Saran untuk developer
4. Jika token tersedia atau request tidak membutuhkan token:
   - Request diproses normal

## Public Endpoints

Endpoint berikut **TIDAK** membutuhkan bearer token:
- `/authless/*` - Endpoint tanpa autentikasi
- `/captcha` - Generate captcha
- `/validate-captcha` - Validasi captcha
- `/register/*` - Registrasi user
- `/check-email` - Cek email
- `/login` - Login (kecuali `/login/token`)
- `/assets/*` - Static assets
- `/i18n/*` - File internasionalisasi

## Contoh Output Console

### Token Tersedia
```
[API Queue] Token Status
  ✓ Bearer token is available
  Authenticated API requests are allowed
```

### Token Tidak Tersedia
```
[API Queue] Token Status
  ⚠ Bearer token is NOT available
  Only public API requests are allowed
```

### Request Diblokir
```
[API Queue] 2026-01-13T10:30:45.123Z
  ⚠ BLOCKED: GET /admission-http/v1/student/profile
  Reason: Request requires Bearer token but token is not available
  Action: Request has been cancelled to prevent unauthorized API call
  Tip: Ensure user is logged in before making authenticated requests
```

## API Public Methods

### `updateTokenStatus()`
Memperbarui status token secara manual. Panggil method ini setelah user login atau logout.

```typescript
// Contoh penggunaan di AuthService
constructor(private sequentialApiInterceptor: SequentialApiInterceptor) {}

login(credentials) {
  return this.http.post('/login', credentials).pipe(
    tap(() => {
      // Update token status setelah login berhasil
      this.sequentialApiInterceptor.updateTokenStatus();
    })
  );
}

logout() {
  this.localStorageService.clear();
  // Update token status setelah logout
  this.sequentialApiInterceptor.updateTokenStatus();
  window.location.reload();
}
```

### `isTokenCurrentlyAvailable()`
Mengecek status token saat ini.

```typescript
const hasToken = this.sequentialApiInterceptor.isTokenCurrentlyAvailable();
if (!hasToken) {
  console.log('User belum login');
}
```

## Konfigurasi

### Menambah Public Endpoint
Jika ada endpoint baru yang tidak membutuhkan autentikasi, tambahkan di array `publicEndpoints` dalam method `requiresBearerToken()`:

```typescript
private requiresBearerToken(request: HttpRequest<any>): boolean {
  const publicEndpoints = [
    '/authless/',
    '/captcha',
    // ... existing endpoints
    '/your-new-public-endpoint', // Tambahkan di sini
  ];
  // ...
}
```

### Menonaktifkan Token Validation
Jika ingin menonaktifkan fitur ini sementara, comment out bagian validasi di method `intercept()`:

```typescript
intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
  // ...
  
  // Comment out bagian ini untuk menonaktifkan validasi
  /*
  if (this.requiresBearerToken(request)) {
    if (!this.isTokenAvailable) {
      // ... blocking logic
    }
  }
  */
  
  // ...
}
```

## Troubleshooting

### Request yang Seharusnya Diizinkan Malah Diblokir
1. Cek apakah endpoint tersebut ada di list `publicEndpoints`
2. Jika tidak, tambahkan endpoint tersebut ke list
3. Atau pastikan token sudah tersimpan di localStorage dengan key yang benar

### Token Tersedia tapi Request Tetap Diblokir
1. Cek format token di localStorage (harus bukan string 'null', 'undefined', atau empty string)
2. Panggil `updateTokenStatus()` untuk refresh status token
3. Cek console untuk melihat status token saat ini

### Request Public Endpoint Membutuhkan Token
1. Cek apakah ada special case seperti `/login/token` yang membutuhkan token meskipun URL-nya mengandung `/login`
2. Tambahkan logic khusus di method `requiresBearerToken()` jika diperlukan

## Testing

### Manual Testing
1. Buka aplikasi di browser baru (clear cache & cookies)
2. Buka Developer Console
3. Coba akses halaman yang membutuhkan autentikasi
4. Cek console untuk melihat warning request yang diblokir
5. Login dengan user valid
6. Cek console untuk melihat status token berubah
7. Coba akses halaman yang sama, seharusnya request berhasil

### Unit Testing
```typescript
describe('SequentialApiInterceptor - Token Validation', () => {
  it('should block authenticated request when token is not available', () => {
    // Test implementation
  });
  
  it('should allow public endpoints without token', () => {
    // Test implementation
  });
  
  it('should allow authenticated request when token is available', () => {
    // Test implementation
  });
});
```

## Changelog

### 2026-01-13
- ✨ Added bearer token validation feature
- ✨ Added automatic token availability check on initialization
- ✨ Added console warning for blocked requests
- ✨ Added public methods: `updateTokenStatus()` and `isTokenCurrentlyAvailable()`
- 📝 Updated documentation

### 2025-01-08
- 🎉 Initial implementation of sequential API interceptor
- ✨ Added request queueing and sequential processing
- ✨ Added retry logic with configurable attempts
- ✨ Added request statistics and logging
