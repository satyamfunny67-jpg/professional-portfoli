import { createHmac, timingSafeEqual } from 'node:crypto';

export const BOOKING_OTP_CHALLENGE_COOKIE = 'booking_otp_challenge';
export const BOOKING_EMAIL_VERIFIED_COOKIE = 'booking_email_verified';
export const BOOKING_OTP_TTL_MS = 10 * 60 * 1000;
export const BOOKING_EMAIL_VERIFIED_TTL_MS = 20 * 60 * 1000;
export const BOOKING_OTP_MAX_ATTEMPTS = 5;

export interface BookingOtpChallenge {
  version: 1;
  email: string;
  codeDigest: string;
  nonce: string;
  expiresAt: number;
  attempts: number;
  sentAt: number;
  rateWindowStartedAt: number;
  sendsInWindow: number;
}

export interface BookingEmailVerification {
  version: 1;
  email: string;
  verifiedAt: number;
  expiresAt: number;
}

export function getBookingOtpSecret(): string | null {
  const secret = process.env.BOOKING_OTP_SECRET?.trim().replace(/^["'](.*)["']$/, '$1').trim();
  return secret && secret.length >= 32 ? secret : null;
}

export function signBookingToken(payload: object, secret = getBookingOtpSecret()): string {
  if (!secret) throw new Error('BOOKING_OTP_SECRET is missing or too short.');
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = createHmac('sha256', secret).update(encoded).digest('base64url');
  return `${encoded}.${signature}`;
}

export function readBookingToken<T>(token: string | undefined, secret: string | null = getBookingOtpSecret()): T | null {
  if (!token || !secret) return null;
  const separator = token.lastIndexOf('.');
  if (separator <= 0) return null;

  const encoded = token.slice(0, separator);
  const suppliedSignature = Buffer.from(token.slice(separator + 1), 'base64url');
  const expectedSignature = createHmac('sha256', secret).update(encoded).digest();
  if (suppliedSignature.length !== expectedSignature.length || !timingSafeEqual(suppliedSignature, expectedSignature)) {
    return null;
  }

  try {
    return JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as T;
  } catch {
    return null;
  }
}

export function createBookingOtpDigest(email: string, code: string, nonce: string, secret = getBookingOtpSecret()): string {
  if (!secret) throw new Error('BOOKING_OTP_SECRET is missing or too short.');
  return createHmac('sha256', secret).update(`${email}:${code}:${nonce}`).digest('base64url');
}

export function bookingOtpDigestMatches(expected: string, actual: string): boolean {
  const expectedBytes = Buffer.from(expected);
  const actualBytes = Buffer.from(actual);
  return expectedBytes.length === actualBytes.length && timingSafeEqual(expectedBytes, actualBytes);
}
