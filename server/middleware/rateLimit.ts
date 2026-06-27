import { Request, Response, NextFunction } from "express";
import rateLimit from "express-rate-limit";

// General limiter: 300 requests / 15 minutes globally
// Raised from 100 because a single page load (home → catalog → products) can easily
// hit 100 requests: featured products, product list, /api/auth/me on mount, etc.
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: "Too many requests from this IP, please try again after 15 minutes."
  }
});

// Strict limiter for auth write endpoints only (OTP send/verify is the sensitive one)
const strictLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: "Too many attempts from this IP. Security threshold reached. Please try again in 15 minutes."
  }
});

export function rateLimiter(req: Request, res: Response, next: NextFunction) {
  const path = req.path;

  // Only apply strict limiting to OTP endpoints (not /login — login is called on every mount if token exists)
  if (
    path.endsWith("/send-otp") ||
    path.endsWith("/verify-otp")
  ) {
    return strictLimiter(req, res, next);
  }

  return globalLimiter(req, res, next);
}