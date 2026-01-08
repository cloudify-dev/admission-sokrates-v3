# API Retry Mechanism Guide

## 📋 Overview

The `SequentialApiInterceptor` now includes **automatic retry mechanism** for failed API calls. When an API request fails due to network issues or server errors, it will automatically retry up to 2 times before giving up.

## 🔄 How It Works

### Retry Flow

```
┌─────────────────────────────────────────────────────────┐
│  API Call: GET /v1/candidates                           │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
              [Execute Request]
                     │
         ┌───────────┴───────────┐
         │                       │
         ▼                       ▼
    [SUCCESS]               [FAILURE]
         │                       │
         │                       ▼
         │              [Check if Retryable?]
         │                       │
         │           ┌───────────┴───────────┐
         │           │                       │
         │           ▼                       ▼
         │      [YES - Retry]          [NO - Throw Error]
         │           │                       │
         │           ▼                       │
         │    [Wait 1 second]                │
         │           │                       │
         │           ▼                       │
         │    [Retry Attempt 1/2]            │
         │           │                       │
         │   ┌───────┴───────┐               │
         │   │               │               │
         │   ▼               ▼               │
         │ [SUCCESS]    [Still Fails?]       │
         │   │               │               │
         │   │               ▼               │
         │   │        [Retry Attempt 2/2]    │
         │   │               │               │
         │   │       ┌───────┴───────┐       │
         │   │       │               │       │
         │   │       ▼               ▼       │
         │   │   [SUCCESS]    [Still Fails?] │
         │   │       │               │       │
         │   └───────┴───────────────┴───────┘
         │                   │
         └───────────────────┴──────► [Return Response/Error]
```

## ⚙️ Configuration

### Default Settings

```typescript
private readonly MAX_RETRIES = 2;  // Maximum retry attempts
private readonly RETRY_DELAY_MS = 1000;  // 1 second delay between retries
```

### Customize Retry Settings

Edit `src/app/@core/interceptors/sequential-api.interceptor.ts`:

```typescript
// Line ~51
private readonly MAX_RETRIES = 3;  // ← Change to 3 retries
private readonly RETRY_DELAY_MS = 2000;  // ← Change to 2 seconds delay
```

**Recommended Settings**:

| Scenario | MAX_RETRIES | RETRY_DELAY_MS | Reason |
|----------|-------------|----------------|--------|
| **Default** | 2 | 1000ms | Balanced approach |
| **Aggressive** | 3 | 500ms | Quick recovery, more attempts |
| **Conservative** | 1 | 2000ms | Less aggressive, longer wait |
| **No Retry** | 0 | - | Not recommended |

## 🎯 What Gets Retried?

### ✅ WILL RETRY (Recoverable Errors)

#### Network Errors (Status 0)
- Connection timeout
- Network unreachable
- DNS resolution failure
- CORS errors (in some cases)

**Example**:
```
Error: Http failure response for http://api.example.com/v1/candidates: 0 Unknown Error
→ WILL RETRY
```

#### Server Errors (5xx)
- `500 Internal Server Error` - Server crashed or bug
- `502 Bad Gateway` - Gateway/proxy error
- `503 Service Unavailable` - Server temporarily down
- `504 Gateway Timeout` - Upstream server timeout

**Example**:
```
Error: Http failure response for http://api.example.com/v1/candidates: 500 Internal Server Error
→ WILL RETRY
```

### ❌ WON'T RETRY (Non-Recoverable Errors)

#### Client Errors (4xx)
- `400 Bad Request` - Invalid request data
- `401 Unauthorized` - Not authenticated
- `403 Forbidden` - No permission
- `404 Not Found` - Resource doesn't exist
- `422 Unprocessable Entity` - Validation error

**Example**:
```
Error: Http failure response for http://api.example.com/v1/candidates: 401 Unauthorized
→ WON'T RETRY (throw error immediately)
```

**Why?**
- These errors are caused by application logic
- Retrying won't fix them
- Need to fix the request or handle the error

## 📊 Console Logs

### Successful Request (No Retry Needed)

```
[API Queue] 2025-01-08T10:30:45.123Z
  ➤ GET /v1/candidates
  Queue: 0 pending

[API Queue] 2025-01-08T10:30:45.456Z
  ✓ GET /v1/candidates
  Status: 200
  Queue: 0 pending
```

### Failed Request with Retries (Success on 2nd Attempt)

```
[API Queue] 2025-01-08T10:30:45.123Z
  ➤ GET /v1/candidates
  Queue: 0 pending

[API Queue] 2025-01-08T10:30:46.000Z
  ↻ GET /v1/candidates - Retrying (1/2)
  Status: 500
  Error: Internal Server Error
  Waiting 1000ms before retry...

[API Queue] 2025-01-08T10:30:47.100Z
  ↻ GET /v1/candidates - Retrying (2/2)
  Status: 500
  Error: Internal Server Error
  Waiting 1000ms before retry...

[API Queue] 2025-01-08T10:30:48.200Z
  ✓ GET /v1/candidates (Retry 2/2)
  Status: 200
  Queue: 0 pending
```

### Failed Request After All Retries

```
[API Queue] 2025-01-08T10:30:45.123Z
  ➤ GET /v1/candidates
  Queue: 0 pending

[API Queue] 2025-01-08T10:30:46.000Z
  ↻ GET /v1/candidates - Retrying (1/2)
  Status: 500
  Error: Internal Server Error
  Waiting 1000ms before retry...

[API Queue] 2025-01-08T10:30:47.100Z
  ↻ GET /v1/candidates - Retrying (2/2)
  Status: 500
  Error: Internal Server Error
  Waiting 1000ms before retry...

[API Queue] 2025-01-08T10:30:48.200Z
  ✗ GET /v1/candidates (Retry 2/2)
  Status: 500
  Error: Internal Server Error
  Queue: 0 pending
  Failed after 2 retries
```

### Non-Retryable Error (4xx)

```
[API Queue] 2025-01-08T10:30:45.123Z
  ➤ GET /v1/candidates
  Queue: 0 pending

[API Queue] 2025-01-08T10:30:45.456Z
  ✗ GET /v1/candidates
  Status: 401
  Error: Unauthorized
  Queue: 0 pending
```

## 📈 Statistics

The interceptor now tracks retry attempts:

```typescript
const stats = sequentialApiInterceptor.getStats();
console.log(stats);

// Output:
{
  totalRequests: 100,
  completedRequests: 95,
  failedRequests: 3,
  retriedRequests: 6,  // ← NEW! (3 failed × 2 retries each)
  queuedRequests: 0
}
```

**Understanding `retriedRequests`**:
- If 3 requests failed after 2 retries each: `retriedRequests = 6`
- This is the total number of retry attempts, not unique requests

## 🎯 Use Cases

### When Retry Helps

✅ **Temporary Network Issues**
```
User on unstable WiFi → Request fails → Auto retry → Success
```

✅ **Server Temporarily Overloaded**
```
Server returns 503 → Wait 1 second → Retry → Server recovered → Success
```

✅ **Gateway/Proxy Issues**
```
502 Bad Gateway → Retry → Gateway recovered → Success
```

### When Retry Doesn't Help

❌ **Invalid Request Data**
```
400 Bad Request → Won't retry → Fix request data in code
```

❌ **Authentication Issues**
```
401 Unauthorized → Won't retry → User needs to login
```

❌ **Resource Not Found**
```
404 Not Found → Won't retry → Check URL or resource ID
```

## 🔧 Advanced Configuration

### Disable Retry for Specific Requests

You can add custom logic in `shouldRetry()` method:

```typescript
private shouldRetry(error: HttpErrorResponse): boolean {
  // Don't retry for specific endpoints
  if (error.url?.includes('/no-retry-endpoint')) {
    return false;
  }

  // Retry on network errors
  if (error.status === 0) {
    return true;
  }

  // Retry on server errors
  if (error.status >= 500 && error.status < 600) {
    return true;
  }

  return false;
}
```

### Exponential Backoff (Advanced)

For more sophisticated retry logic:

```typescript
// Instead of fixed delay
private readonly RETRY_DELAY_MS = 1000;

// Use exponential backoff
private getRetryDelay(retryAttempt: number): number {
  return Math.pow(2, retryAttempt) * 1000;  // 1s, 2s, 4s, 8s...
}

// Then in retryWhen:
return timer(this.getRetryDelay(retryAttempt));
```

## 📝 Best Practices

### DO ✅

1. **Keep MAX_RETRIES low** (2-3) to avoid long waits
2. **Use appropriate delay** (1-2 seconds) between retries
3. **Monitor retry statistics** to identify problematic endpoints
4. **Log retry attempts** for debugging

### DON'T ❌

1. **Don't set MAX_RETRIES too high** (>5) - wastes time
2. **Don't retry 4xx errors** - they won't be fixed by retrying
3. **Don't use very short delays** (<500ms) - server needs time to recover
4. **Don't disable retry** unless you have a good reason

## 🐛 Troubleshooting

### Issue: Too Many Retries

**Symptom**: Requests take too long to fail

**Solution**:
```typescript
private readonly MAX_RETRIES = 1;  // Reduce retries
private readonly RETRY_DELAY_MS = 500;  // Shorter delay
```

### Issue: Not Retrying When It Should

**Symptom**: 5xx errors not being retried

**Solution**: Check `shouldRetry()` logic and console logs

### Issue: Retrying 4xx Errors

**Symptom**: 401/403 errors being retried

**Solution**: Verify `shouldRetry()` only returns true for 5xx and status 0

## 📚 Related Documentation

- `README.md` - Main interceptor documentation
- `sequential-api.interceptor.ts` - Source code

---

**Last Updated**: 2025-01-08  
**Version**: 2.0.0 (with Retry)  
**Author**: Ariel Sefrian

