interface RateLimitConfig {
  limit: number;
  windowMs: number;
}

// Simple in-memory store for rate limiting
// In production with multiple instances, use Redis/KV store
const trackers = new Map<string, { count: number; expiresAt: number }>();

export function rateLimit(ip: string, config: RateLimitConfig = { limit: 20, windowMs: 60 * 1000 }) {
  const now = Date.now();
  const tracker = trackers.get(ip);

  // If no tracker or expired, reset
  if (!tracker || now > tracker.expiresAt) {
    trackers.set(ip, {
      count: 1,
      expiresAt: now + config.windowMs,
    });
    return true;
  }

  // Increment and check
  tracker.count++;
  return tracker.count <= config.limit;
}

// Cleanup interval to prevent memory leaks (runs every 5 mins)
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const now = Date.now();
    trackers.forEach((tracker, ip) => {
      if (now > tracker.expiresAt) {
        trackers.delete(ip);
      }
    });
  }, 5 * 60 * 1000);
}
