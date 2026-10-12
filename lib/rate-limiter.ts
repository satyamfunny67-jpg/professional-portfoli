type RateLimitBucket = {
  windowStartedAt: number;
  count: number;
};

const rateLimitStore = new Map<string, RateLimitBucket>();
const MAX_ENTRIES = 5000;
let lastCleanup = Date.now();

function purgeExpiredBuckets() {
  const now = Date.now();
  if (now - lastCleanup < 60_000 && rateLimitStore.size < MAX_ENTRIES) {
    return;
  }
  lastCleanup = now;

  for (const [key, bucket] of rateLimitStore.entries()) {
    // If older than 15 minutes, safely delete
    if (now - bucket.windowStartedAt > 15 * 60_000) {
      rateLimitStore.delete(key);
    }
  }

  // If still too large, delete oldest entries
  if (rateLimitStore.size > MAX_ENTRIES) {
    const toDelete = rateLimitStore.size - MAX_ENTRIES;
    let count = 0;
    for (const key of rateLimitStore.keys()) {
      if (count++ >= toDelete) break;
      rateLimitStore.delete(key);
    }
  }
}

/**
 * Checks whether an identifier (e.g. IP + endpoint) has exceeded the rate limit.
 * @param identifier Unique key representing client IP & action (e.g. `contact:1.2.3.4`)
 * @param maxRequests Maximum allowed requests within the time window
 * @param windowMs Duration of the sliding time window in milliseconds
 */
export function checkRateLimit(
  identifier: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; remaining: number; resetSeconds: number } {
  purgeExpiredBuckets();

  const now = Date.now();
  const bucket = rateLimitStore.get(identifier);

  if (!bucket || now - bucket.windowStartedAt >= windowMs) {
    rateLimitStore.set(identifier, { windowStartedAt: now, count: 1 });
    return { allowed: true, remaining: maxRequests - 1, resetSeconds: Math.ceil(windowMs / 1000) };
  }

  if (bucket.count >= maxRequests) {
    const resetSeconds = Math.ceil((windowMs - (now - bucket.windowStartedAt)) / 1000);
    return { allowed: false, remaining: 0, resetSeconds };
  }

  bucket.count++;
  const resetSeconds = Math.ceil((windowMs - (now - bucket.windowStartedAt)) / 1000);
  return { allowed: true, remaining: maxRequests - bucket.count, resetSeconds };
}

const IP_FORMAT = /^[a-fA-F0-9:.]+$/;

export function getClientIp(req: Request): string {
  const forwardedFor = req.headers.get('x-forwarded-for');
  if (forwardedFor) {
    const candidate = forwardedFor.split(',')[0].trim();
    if (IP_FORMAT.test(candidate) && candidate.length <= 45) {
      return candidate;
    }
  }
  const realIp = req.headers.get('x-real-ip');
  if (realIp) {
    const candidate = realIp.trim();
    if (IP_FORMAT.test(candidate) && candidate.length <= 45) {
      return candidate;
    }
  }
  return 'unknown-ip';
}
