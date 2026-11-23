import { defaultLimiter } from "./limiter.js";

// Express middleware applying sliding-window rate limiting per client IP
export const rateLimiterMiddleware = (req, res, next) => {
  try {
    const ip = defaultLimiter.getClientIp(req);
    const result = defaultLimiter.consume(ip);

    res.setHeader("RateLimit-Limit", result.limit);
    res.setHeader("RateLimit-Remaining", result.remaining);
    res.setHeader("RateLimit-Reset", Math.ceil(result.resetInMs / 1000));

    if (!result.allowed) {
      res.setHeader("Retry-After", Math.ceil(result.resetInMs / 1000));
      return res.status(429).json({
        message: "Too many requests. Please slow down.",
        limit: result.limit,
        remaining: result.remaining,
        resetInMs: result.resetInMs,
      });
    }

    next();
  } catch (error) {
    console.warn("Rate limiter encountered an issue, allowing request through:", error.message);
    next();
  }
};
