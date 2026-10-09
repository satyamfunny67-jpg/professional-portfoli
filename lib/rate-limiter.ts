type RateLimitBucket = {
  windowStartedAt: number;
  count: number;
};

const rateLimitStore = new Map<string, RateLimitBucket>();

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

export function getClientIp(req: Request): string {
  const forwardedFor = req.headers.get('x-forwarded-for');
  if (forwardedFor) {
    return forwardedFor.split(',')[0].trim();
  }
  const realIp = req.headers.get('x-real-ip');
  if (realIp) {
    return realIp.trim();
  }
  return 'unknown-ip';
}
