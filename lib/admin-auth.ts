import { cookies } from 'next/headers';
import crypto from 'node:crypto';

const COOKIE_NAME = 'admin_auth';

function getAdminSecret(): string {
  const secret = process.env.ADMIN_PASSWORD;
  if (!secret || secret.trim().length === 0) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('[Security] ADMIN_PASSWORD environment variable is required in production.');
    }
    return 'dev-secret-only-for-local-testing';
  }
  return secret;
}

/**
 * Generates a signed, expiring admin session token.
 * Payload: expTimestamp.nonce.hmacSignature
 */
export function getAdminAuthToken(): string {
  const secret = getAdminSecret();
  // Valid for 7 days
  const expiresAt = Date.now() + 7 * 24 * 60 * 60 * 1000;
  const nonce = crypto.randomBytes(16).toString('hex');
  const payload = `${expiresAt}.${nonce}`;
  const signature = crypto.createHmac('sha256', secret).update(payload).digest('hex');
  return `${payload}.${signature}`;
}

export function checkAdminAuth(): boolean {
  try {
    const token = cookies().get(COOKIE_NAME)?.value;
    if (!token) return false;

    const parts = token.split('.');
    if (parts.length !== 3) return false;

    const [expiresAtStr, nonce, receivedSig] = parts;
    const expiresAt = parseInt(expiresAtStr, 10);
    if (Number.isNaN(expiresAt) || Date.now() > expiresAt) {
      return false; // Token expired
    }

    const secret = getAdminSecret();
    const payload = `${expiresAtStr}.${nonce}`;
    const expectedSig = crypto.createHmac('sha256', secret).update(payload).digest('hex');

    const expectedBuf = Buffer.from(expectedSig, 'utf8');
    const receivedBuf = Buffer.from(receivedSig, 'utf8');

    if (expectedBuf.length !== receivedBuf.length) {
      return false;
    }

    return crypto.timingSafeEqual(expectedBuf, receivedBuf);
  } catch (error) {
    console.error('[Security] Session validation error:', error);
    return false;
  }
}

export function verifyAuth(): void {
  if (!checkAdminAuth()) {
    throw new Error('Unauthorized');
  }
}

