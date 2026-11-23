// In-memory sliding window rate limiter
// Tracks request timestamps per client IP within a rolling time window

export class InMemoryRateLimiter {
  constructor(options = {}) {
    this.windowMs = options.windowMs || 5000;
    this.maxRequests = options.maxRequests || 50;
    this.hits = new Map();

    const cleanupInterval = options.cleanupInterval || 60000;
    this.cleanupTimer = setInterval(() => this.cleanup(), cleanupInterval);
    if (this.cleanupTimer.unref) {
      this.cleanupTimer.unref();
    }
  }

  getClientIp(req) {
    const forwarded = req.headers && req.headers["x-forwarded-for"];
    if (forwarded) {
      return forwarded.split(",")[0].trim();
    }
    return req.ip || req.socket?.remoteAddress || "127.0.0.1";
  }

  consume(ip) {
    const now = Date.now();
    const timestamps = this.hits.get(ip) || [];
    const validTimestamps = timestamps.filter(
      (time) => now - time < this.windowMs
    );

    if (validTimestamps.length >= this.maxRequests) {
      const oldest = validTimestamps[0];
      const resetInMs = oldest + this.windowMs - now;
      this.hits.set(ip, validTimestamps);
      return {
        allowed: false,
        limit: this.maxRequests,
        remaining: 0,
        resetInMs: Math.max(0, resetInMs),
      };
    }

    validTimestamps.push(now);
    this.hits.set(ip, validTimestamps);
    return {
      allowed: true,
      limit: this.maxRequests,
      remaining: this.maxRequests - validTimestamps.length,
      resetInMs: this.windowMs,
    };
  }

  cleanup() {
    const now = Date.now();
    for (const [ip, timestamps] of this.hits.entries()) {
      const active = timestamps.filter((time) => now - time < this.windowMs);
      if (active.length === 0) {
        this.hits.delete(ip);
      } else {
        this.hits.set(ip, active);
      }
    }
  }

  destroy() {
    if (this.cleanupTimer) {
      clearInterval(this.cleanupTimer);
    }
    this.hits.clear();
  }
}

export const defaultLimiter = new InMemoryRateLimiter({
  windowMs: 5000,
  maxRequests: 50,
});
