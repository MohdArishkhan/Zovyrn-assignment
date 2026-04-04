const buckets = new Map();

export function checkRateLimit(key, { limit, windowMs }) {
  const now = Date.now();
  const windowStart = now - windowMs;

  const existing = buckets.get(key) || [];
  const hitsInWindow = existing.filter((ts) => ts > windowStart);

  if (hitsInWindow.length >= limit) {
    const resetAt = Math.min(...hitsInWindow) + windowMs;
    return {
      allowed: false,
      remaining: 0,
      resetAt,
      retryAfter: Math.max(1, Math.ceil((resetAt - now) / 1000)),
    };
  }

  hitsInWindow.push(now);
  buckets.set(key, hitsInWindow);

  return {
    allowed: true,
    remaining: Math.max(0, limit - hitsInWindow.length),
    resetAt: now + windowMs,
    retryAfter: 0,
  };
}
