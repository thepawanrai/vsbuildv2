import type { NextFunction, Request, Response } from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';

export const securityHeaders = helmet({
  contentSecurityPolicy: false,
  frameguard: false,
  crossOriginEmbedderPolicy: false,
  crossOriginResourcePolicy: { policy: 'cross-origin' },
});

export const contactRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 8,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    ok: false,
    code: 'RATE_LIMITED',
    message:
      'Too many enquiry attempts from this connection. Please wait a few minutes or reach us directly on WhatsApp at +91 9919833592.',
  },
});

export const chatRateLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    ok: false,
    code: 'RATE_LIMITED',
    message:
      'Too many chat messages in a short window. Please pause a moment or message us directly on WhatsApp at +91 9919833592.',
  },
});

export function apiErrorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  console.error('[Server Error]', err.message);
  if (res.headersSent) {
    return;
  }
  res.status(500).json({
    ok: false,
    code: 'INTERNAL_ERROR',
    message:
      'An unexpected server error occurred. Please contact us on WhatsApp at +91 9919833592.',
  });
}
