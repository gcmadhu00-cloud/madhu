import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(__dirname, 'data');
const INQUIRIES_FILE = path.resolve(DATA_DIR, 'inquiries.jsonl');

interface ContactPayload {
  fullName?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const rateLimiter = new Map<string, RateLimitEntry>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;

function sanitizeSingleLine(value: string): string {
  return value.replace(/[\x00-\x1F\x7F]/g, ' ').replace(/\s+/g, ' ').trim();
}

function sanitizeMultiline(value: string): string {
  return value.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim();
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function checkRateLimit(clientKey: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const existing = rateLimiter.get(clientKey);
  if (!existing || existing.resetAt <= now) {
    rateLimiter.set(clientKey, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return { allowed: true, retryAfterSec: 0 };
  }
  if (existing.count >= RATE_MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }
  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

async function persistInquiry(record: {
  id: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  receivedAt: string;
}): Promise<void> {
  if (!INQUIRIES_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path boundary');
  }
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.appendFile(INQUIRIES_FILE, JSON.stringify(record) + '\n', { encoding: 'utf8' });
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use(express.json({ limit: '16kb' }));

  app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError && 'body' in err) {
      res.status(400).json({ ok: false, error: 'Invalid JSON request payload.' });
      return;
    }
    next(err);
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    const rate = checkRateLimit(clientIp);
    if (!rate.allowed) {
      res.setHeader('Retry-After', String(rate.retryAfterSec));
      res.status(429).json({
        ok: false,
        error: 'Too many messages sent recently. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = (req.body ?? {}) as ContactPayload;
    if (
      typeof body.fullName !== 'string' ||
      typeof body.email !== 'string' ||
      typeof body.subject !== 'string' ||
      typeof body.message !== 'string'
    ) {
      res.status(400).json({
        ok: false,
        error: 'All form fields must be valid text values.',
      });
      return;
    }

    const fullName = sanitizeSingleLine(body.fullName);
    const email = sanitizeSingleLine(body.email).toLowerCase();
    const subject = sanitizeSingleLine(body.subject);
    const message = sanitizeMultiline(body.message);

    const fieldErrors: Record<string, string> = {};
    if (fullName.length < 2 || fullName.length > 100) {
      fieldErrors.fullName = 'Please enter your full name (2 to 100 characters).';
    }
    if (email.length > 150 || !isValidEmail(email)) {
      fieldErrors.email = 'Please enter a valid email address.';
    }
    if (subject.length < 3 || subject.length > 150) {
      fieldErrors.subject = 'Please enter a clear subject (3 to 150 characters).';
    }
    if (message.length < 10 || message.length > 3000) {
      fieldErrors.message = 'Please enter a message between 10 and 3000 characters.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Please review the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const inquiryRecord = {
      id: crypto.randomUUID(),
      fullName,
      email,
      subject,
      message,
      receivedAt: new Date().toISOString(),
    };

    try {
      await persistInquiry(inquiryRecord);
      res.status(201).json({
        ok: true,
        id: inquiryRecord.id,
        receivedAt: inquiryRecord.receivedAt,
        message: 'Thank you! Your message has been delivered to Madhu G C.',
      });
    } catch {
      res.status(500).json({
        ok: false,
        error: 'Unable to save your inquiry right now. Please email gcmadhu00@gmail.com directly.',
      });
    }
  });

  if (IS_PRODUCTION) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
