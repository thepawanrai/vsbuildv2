import { Router } from 'express';
import type { Request, Response } from 'express';
import {
  generateChatReply,
  isGeminiConfigured,
  type ChatHistoryMessage,
} from './chat.ts';
import {
  isSmtpConfigured,
  sendEnquiryEmail,
  type EnquiryPayload,
} from './mailer.ts';
import { chatRateLimiter, contactRateLimiter } from './middleware.ts';

const ALLOWED_SERVICES = new Set([
  'Architecture',
  'Residential Construction',
  'Renovation & Remodeling',
  'Interior Design',
  'Real Estate Mandate',
  'Property Sale',
  'Property Purchase',
  'Career Application',
  'Referral Submission',
  'Channel Partner Enquiry',
  'Client Feedback',
  'Other',
]);

const recentSubmissions = new Map<string, number>();
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000;

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function sanitizeMultiline(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

function isValidIndianMobile(digits: string): boolean {
  return /^[6-9]\d{9}$/.test(digits);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function pruneOldDuplicates(now: number) {
  for (const [key, timestamp] of recentSubmissions.entries()) {
    if (now - timestamp > DUPLICATE_WINDOW_MS) {
      recentSubmissions.delete(key);
    }
  }
}

export const apiRouter = Router();

apiRouter.get('/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    smtpConfigured: isSmtpConfigured(),
    aiConfigured: isGeminiConfigured(),
  });
});

apiRouter.post('/chat', chatRateLimiter, async (req: Request, res: Response) => {
  const body = (req.body ?? {}) as Record<string, unknown>;
  const rawMessages = Array.isArray(body.messages) ? body.messages : [];

  const sanitizedMessages: ChatHistoryMessage[] = [];
  for (const item of rawMessages) {
    if (!item || typeof item !== 'object') continue;
    const record = item as Record<string, unknown>;
    const role = record.role === 'assistant' ? 'assistant' : 'user';
    const text = sanitizeText(record.text, 800);
    if (text) {
      sanitizedMessages.push({ role, text });
    }
  }

  const latest = sanitizedMessages[sanitizedMessages.length - 1];
  if (!latest || latest.role !== 'user') {
    res.status(400).json({
      ok: false,
      code: 'VALIDATION_ERROR',
      message: 'Please enter a message to ask our assistant.',
    });
    return;
  }

  if (!isGeminiConfigured()) {
    res.status(503).json({
      ok: false,
      code: 'AI_NOT_CONFIGURED',
      message:
        'Live chat assistant is not configured right now. Please connect directly on WhatsApp or call +91 9919833592 for immediate help.',
    });
    return;
  }

  try {
    const reply = await generateChatReply(sanitizedMessages);
    res.status(200).json({
      ok: true,
      reply,
    });
  } catch (err) {
    console.error(
      '[Gemini Chat Error]',
      err instanceof Error ? err.message : 'Unknown error',
    );
    res.status(502).json({
      ok: false,
      code: 'AI_UPSTREAM_ERROR',
      message:
        'Unable to reach our assistant at the moment. Please reach us directly on WhatsApp or call +91 9919833592.',
    });
  }
});

apiRouter.post(
  '/contact',
  contactRateLimiter,
  async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;

    // Basic honeypot trap for automated spam
    const honeypot = sanitizeText(body.companyWebsite, 100);
    if (honeypot) {
      res.status(400).json({
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Unable to process this submission.',
      });
      return;
    }

    const fullName = sanitizeText(body.fullName, 100);
    const mobileNormalized = normalizeIndianMobile(
      sanitizeText(body.mobileNumber, 25),
    );
    const email = sanitizeText(body.email, 160).toLowerCase();
    const serviceRequired = sanitizeText(body.serviceRequired, 60);
    const projectLocation = sanitizeText(body.projectLocation, 150);
    const estimatedBudget = sanitizeText(body.estimatedBudget, 80);
    const message = sanitizeMultiline(body.message, 2000);

    const fieldErrors: Record<string, string> = {};

    if (fullName.length < 2) {
      fieldErrors.fullName = 'Please enter your full name (minimum 2 characters).';
    }
    if (!isValidIndianMobile(mobileNormalized)) {
      fieldErrors.mobileNumber =
        'Please enter a valid 10-digit Indian mobile number.';
    }
    if (email && !isValidEmail(email)) {
      fieldErrors.email = 'Please enter a valid email address.';
    }
    if (!ALLOWED_SERVICES.has(serviceRequired)) {
      fieldErrors.serviceRequired = 'Please select a valid service.';
    }
    if (projectLocation.length < 2) {
      fieldErrors.projectLocation =
        'Please enter your project city or locality (e.g. Gomti Nagar, Lucknow).';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Please review the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const now = Date.now();
    pruneOldDuplicates(now);
    const dedupeKey = `${mobileNormalized}:${serviceRequired}:${message.slice(0, 80)}`;
    if (recentSubmissions.has(dedupeKey)) {
      res.status(429).json({
        ok: false,
        code: 'DUPLICATE_SUBMISSION',
        message:
          'We already received a similar enquiry from you moments ago. If urgent, please message us directly on WhatsApp.',
      });
      return;
    }

    if (!isSmtpConfigured()) {
      res.status(503).json({
        ok: false,
        code: 'SMTP_NOT_CONFIGURED',
        message:
          'Email notifications are not yet configured on this server (SMTP_HOST, SMTP_USER, SMTP_PASS, CONTACT_EMAIL environment variables required). Please send your enquiry directly via WhatsApp or call +91 9919833592 so your request is never missed.',
      });
      return;
    }

    const payload: EnquiryPayload = {
      fullName,
      mobileNumber: mobileNormalized,
      email: email || undefined,
      serviceRequired,
      projectLocation,
      estimatedBudget: estimatedBudget || undefined,
      message: message || undefined,
    };

    try {
      await sendEnquiryEmail(payload);
      recentSubmissions.set(dedupeKey, now);
      res.status(200).json({
        ok: true,
        message:
          'Thank you for reaching out to VS Buildscape. Your enquiry has been sent to our team, and we will connect with you shortly.',
      });
    } catch (err) {
      console.error(
        '[SMTP Error]',
        err instanceof Error ? err.message : 'Unknown error',
      );
      res.status(502).json({
        ok: false,
        code: 'EMAIL_DELIVERY_FAILED',
        message:
          'We encountered an issue delivering your email notification. Please connect with us directly on WhatsApp or call +91 9919833592.',
      });
    }
  },
);
