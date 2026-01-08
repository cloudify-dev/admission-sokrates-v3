# Sequential API Interceptor

## 📋 Overview

The `SequentialApiInterceptor` ensures **ALL HTTP requests in the application are executed sequentially** (one at a time). This prevents race conditions, intermittent issues, and data inconsistencies caused by concurrent API calls.

## 🎯 Purpose

### Problem
When multiple API calls are made simultaneously:
- Race conditions can occur (e.g., two updates to the same resource)
- Intermittent failures due to server-side race conditions
- Data inconsistency when operations depend on each other
- Unpredictable behavior when order matters

### Solution
This interceptor queues ALL HTTP requests and processes them one by one:
1. Request A starts → completes
2. Request B starts → completes
3. Request C starts → completes
4. And so on...

## 🚀 How It Works

### Request Filtering

The interceptor **ONLY queues API calls** from services in `@core/api`. Other requests (assets, i18n files, etc.) pass through without queueing.

**Intercepted (Queued):**
- ✅ `/admission-http/*` - AdmissionService
- ✅ `/student-data-http/*` - StudentDataService
- ✅ `/academic-http/*` - AcademicService
- ✅ `/finance-http/*` - FinanceService
- ✅ All other `*-http` services

**Not Intercepted (Pass Through):**
- ❌ `/assets/*` - Static assets
- ❌ `/i18n/*` - Translation files
- ❌ `*.json`, `*.js`, `*.css` - Config/script files
- ❌ `ngsw-worker.js` - Service worker

```
API Call A ──┐
             ├──► [Queue] ──► Process One by One ──► Server
API Call B ──┤
             │
API Call C ──┘

Asset Request ──► Pass Through ──► Server (no queue)

Timeline:
[API A starts] ──► [API A completes] ──► [API B starts] ──► [API B completes]
```

### Technical Implementation

1. **HTTP Interceptor**: Intercepts ALL HTTP requests globally
2. **RxJS Queue**: Uses `Subject` + `concatMap` to process requests sequentially
3. **Observable Pattern**: Returns Observable to maintain Angular's async pattern
4. **Error Handling**: Errors don't block the queue - next request proceeds

## 📊 Features

### ✅ What It Does
- ✅ Queues API calls from `@core/api` services (GET, POST, PUT, PATCH, DELETE)
- ✅ Filters out assets, i18n files, and static resources
- ✅ Processes API requests one at a time
- ✅ Maintains request order (FIFO - First In, First Out)
- ✅ Logs request details for debugging
- ✅ Tracks queue statistics
- ✅ Handles errors gracefully (doesn't block queue)

### ✅ Auto Retry Mechanism (NEW!)
- ✅ **Automatically retries** failed requests (max 2 times)
- ✅ **Smart retry logic**: Only retries network errors and 5xx server errors
- ✅ **Configurable delay**: 1 second delay between retries (configurable)
- ✅ **Detailed logging**: Shows retry attempts in console

### ❌ What It Doesn't Do
- ❌ Doesn't cache responses
- ❌ Doesn't modify request/response data
- ❌ Doesn't add authentication headers (use AuthInterceptor for that)

## 🔧 Configuration

### Enable/Disable Logging

Edit `sequential-api.interceptor.ts`:

```typescript
// Line ~115
private logRequest(...) {
  const enableLogging = true; // ← Set to false to disable logs
  ...
}

// Line ~150
private logStats() {
  const enableStatsLogging = false; // ← Set to true to enable stats
  ...
}
```

### Console Output Example

```
[API Queue] 2025-01-08T10:30:45.123Z
  ➤ GET /v1/candidates
  Queue: 3 pending

[API Queue] 2025-01-08T10:30:45.456Z
  ✓ GET /v1/candidates
  Status: 200
  Queue: 2 pending

[API Queue] 2025-01-08T10:30:45.789Z
  ✗ POST /v1/candidates/123/payment
  Status: 500
  Error: Internal Server Error
  Queue: 1 pending
```

## 📈 Performance Impact

### ⚠️ Important Considerations

**Pros:**
- ✅ Eliminates race conditions
- ✅ Prevents intermittent failures
- ✅ Ensures data consistency
- ✅ Predictable behavior

**Cons:**
- ⚠️ **Slower overall performance** - requests wait for previous ones
- ⚠️ **Longer page load times** - if page makes many API calls
- ⚠️ **User may notice delays** - especially on slow networks

### Performance Example

**Without Sequential Interceptor:**
```
3 API calls × 200ms each = ~200ms total (parallel)
```

**With Sequential Interceptor:**
```
3 API calls × 200ms each = ~600ms total (sequential)
```

## 🧪 Testing

### Check If It's Working

1. Open browser DevTools → Network tab
2. Perform action that triggers multiple API calls
3. Observe: Requests should execute one after another, not simultaneously

### Get Queue Statistics

In browser console:
```javascript
// Access the interceptor (if you expose it)
// This requires adding a service to access the interceptor instance
```

## 🔍 Monitoring

### What to Monitor

1. **Queue Length**: How many requests are waiting
2. **Request Duration**: How long each request takes
3. **Failed Requests**: Which requests are failing
4. **Total Throughput**: Requests per minute

### Logs to Watch

- `Queue: X pending` - Shows how many requests are waiting
- `✗ ERROR` - Failed requests that need attention
- High queue numbers (>10) - May indicate performance issues

## 🛠️ Troubleshooting

### Problem: Page is very slow

**Cause**: Too many sequential API calls on page load

**Solutions:**
1. Reduce number of API calls (combine endpoints)
2. Implement caching for frequently accessed data
3. Use pagination to load data in chunks
4. Consider making some calls parallel (modify interceptor)

### Problem: Request timeout

**Cause**: Request takes too long, blocking queue

**Solutions:**
1. Optimize slow API endpoints
2. Add timeout configuration
3. Implement request cancellation

### Problem: Queue keeps growing

**Cause**: Requests are slower than new requests coming in

**Solutions:**
1. Investigate slow endpoints
2. Implement request throttling
3. Add loading indicators to prevent user from triggering more requests

## 🔄 Alternative Approaches

If full sequential processing is too slow, consider:

### 1. Selective Queueing
Only queue critical operations:
```typescript
// Modify interceptor to check URL
if (request.url.includes('/payment') || request.url.includes('/update')) {
  // Queue these
} else {
  // Allow parallel
  return next.handle(request);
}
```

### 2. Per-Resource Queueing
Queue per resource type (e.g., per candidate):
```typescript
// Separate queues for different resources
const candidateQueue = new Subject();
const batchQueue = new Subject();
```

### 3. Priority Queue
Process high-priority requests first:
```typescript
interface QueuedRequest {
  priority: number; // 1 = high, 10 = low
  ...
}
```

## 📝 Best Practices

1. **Monitor Performance**: Keep an eye on queue length and request duration
2. **Optimize API Calls**: Reduce unnecessary calls
3. **Use Loading Indicators**: Show users that operations are in progress
4. **Implement Caching**: Cache frequently accessed data
5. **Consider Pagination**: Don't load all data at once
6. **Test Thoroughly**: Test with multiple concurrent users

## 🔗 Related Files

- `src/app/@core/interceptors/sequential-api.interceptor.ts` - The interceptor
- `src/app/app.module.ts` - Where interceptor is registered
- `src/app/@core/api/admission.service.ts` - Main API service

## 📚 Resources

- [Angular HTTP Interceptors](https://angular.io/guide/http#intercepting-requests-and-responses)
- [RxJS concatMap](https://rxjs.dev/api/operators/concatMap)
- [HTTP Request Queue Pattern](https://blog.angular-university.io/rxjs-higher-order-mapping/)

## 👥 Support

For questions or issues:
1. Check console logs for errors
2. Review queue statistics
3. Contact Sokrates development team

Thank you Sir @Eko Cahyo Nugroho for the general idea of API Queueing!

---

**Last Updated**: 2025-01-08
**Version**: 1.0.0
**Author**: Ariel Sefrian
**Notable Helpers**: Eko Cahyo Nugroho, Claude Sonnet 4.5

