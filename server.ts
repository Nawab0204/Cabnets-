import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import { validateEnquiryInput } from './src/utils/enquiryValidation.ts';

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');

fs.mkdirSync(UPLOADS_DIR, { recursive: true });

interface StoredEnquiryRecord {
  referenceId: string;
  submittedAt: string;
  fullName: string;
  email: string;
  phone: string;
  projectType: string;
  projectLocation: string;
  description: string;
  preferredContact: string;
  budgetRange: string;
  timeframe: string;
  privacyConsent: boolean;
  attachmentFile: string | null;
  emailDispatched: boolean;
}

const rateLimitMap = new Map<string, number[]>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(clientKey) || []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  );
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateLimitMap.set(clientKey, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(clientKey, timestamps);
  return false;
}

function verifyImageMagicBytes(
  buffer: Buffer,
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp'
): boolean {
  if (buffer.length < 12) return false;
  if (mimeType === 'image/jpeg') {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mimeType === 'image/png') {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (mimeType === 'image/webp') {
    return (
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }
  return false;
}

function saveAttachmentSafely(
  attachment: {
    mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
    base64Data: string;
  } | null
): { fileName: string | null; error?: string } {
  if (!attachment) {
    return { fileName: null };
  }
  const buffer = Buffer.from(attachment.base64Data, 'base64');
  if (!verifyImageMagicBytes(buffer, attachment.mimeType)) {
    return {
      fileName: null,
      error: 'Uploaded image content did not match a valid JPG, PNG, or WebP file.',
    };
  }
  const extMap = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
  } as const;
  const safeFileName = `${crypto.randomUUID()}.${extMap[attachment.mimeType]}`;
  const resolvedPath = path.resolve(UPLOADS_DIR, safeFileName);
  if (!resolvedPath.startsWith(UPLOADS_DIR + path.sep)) {
    return { fileName: null, error: 'Invalid upload path.' };
  }
  fs.writeFileSync(resolvedPath, buffer);
  return { fileName: safeFileName };
}

function appendEnquiryRecord(record: StoredEnquiryRecord): void {
  let existing: StoredEnquiryRecord[] = [];
  if (fs.existsSync(ENQUIRIES_FILE)) {
    try {
      const raw = fs.readFileSync(ENQUIRIES_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      existing = [];
    }
  }
  existing.push(record);
  fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
}

async function dispatchOptionalEmail(
  record: StoredEnquiryRecord
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.ENQUIRY_FROM_EMAIL?.trim();
  const toEmail =
    process.env.ENQUIRY_TO_EMAIL?.trim() || 'Devine.timberworks@gmail.com';

  if (!apiKey || !fromEmail) {
    return false;
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: record.email,
        subject: `New Quotation Enquiry (${record.referenceId}) — ${record.projectType}`,
        text: [
          `Reference: ${record.referenceId}`,
          `Name: ${record.fullName}`,
          `Email: ${record.email}`,
          `Phone: ${record.phone}`,
          `Preferred Contact: ${record.preferredContact}`,
          `Project Type: ${record.projectType}`,
          `Location: ${record.projectLocation}`,
          `Budget Range: ${record.budgetRange}`,
          `Timeframe: ${record.timeframe}`,
          `Attachment Saved: ${record.attachmentFile || 'None'}`,
          '',
          'Project Description:',
          record.description,
        ].join('\n'),
      }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '8mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/enquiries', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        success: false,
        errors: {
          form: 'Too many enquiries sent recently. Please call Rory directly on +353 87 437 7863 or try again shortly.',
        },
      });
      return;
    }

    const validation = validateEnquiryInput(req.body);
    if (!validation.valid || !validation.sanitized) {
      res.status(400).json({
        success: false,
        errors: validation.errors,
      });
      return;
    }

    const savedAttachment = saveAttachmentSafely(validation.sanitized.attachment);
    if (savedAttachment.error) {
      res.status(400).json({
        success: false,
        errors: { attachment: savedAttachment.error },
      });
      return;
    }

    const referenceId = `DT-${new Date().getFullYear()}-${crypto
      .randomBytes(3)
      .toString('hex')
      .toUpperCase()}`;
    const submittedAt = new Date().toISOString();

    const record: StoredEnquiryRecord = {
      referenceId,
      submittedAt,
      fullName: validation.sanitized.fullName,
      email: validation.sanitized.email,
      phone: validation.sanitized.phone,
      projectType: validation.sanitized.projectType,
      projectLocation: validation.sanitized.projectLocation,
      description: validation.sanitized.description,
      preferredContact: validation.sanitized.preferredContact,
      budgetRange: validation.sanitized.budgetRange,
      timeframe: validation.sanitized.timeframe,
      privacyConsent: validation.sanitized.privacyConsent,
      attachmentFile: savedAttachment.fileName,
      emailDispatched: false,
    };

    record.emailDispatched = await dispatchOptionalEmail(record);
    appendEnquiryRecord(record);

    res.status(201).json({
      success: true,
      referenceId,
      submittedAt,
      emailDispatched: record.emailDispatched,
    });
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Devine Timberworks server listening on http://localhost:${PORT}`);
  });
}

startServer();
