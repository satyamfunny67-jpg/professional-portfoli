import { randomInt, randomBytes } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import {
  BOOKING_EMAIL_VERIFIED_COOKIE,
  BOOKING_EMAIL_VERIFIED_TTL_MS,
  BOOKING_OTP_CHALLENGE_COOKIE,
  BOOKING_OTP_MAX_ATTEMPTS,
  BOOKING_OTP_TTL_MS,
  BookingEmailVerification,
  BookingOtpChallenge,
  bookingOtpDigestMatches,
  createBookingOtpDigest,
  getBookingOtpSecret,
  readBookingToken,
  signBookingToken,
} from '../../../../lib/booking-otp';
import { isSmtpConfigured, sendOtpEmail } from '../../../../lib/mail';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RESEND_COOLDOWN_MS = 60_000;
const SEND_WINDOW_MS = 60 * 60_000;
const MAX_SENDS_PER_EMAIL_WINDOW = 5;
const MAX_SENDS_PER_IP_WINDOW = 10;

type SendBucket = { windowStartedAt: number; count: number };
const emailSendBuckets = new Map<string, SendBucket>();
const ipSendBuckets = new Map<string, SendBucket>();

function getSendBucket(map: Map<string, SendBucket>, key: string, now: number): SendBucket {
  const current = map.get(key);
  if (!current || now - current.windowStartedAt >= SEND_WINDOW_MS) {
    const fresh = { windowStartedAt: now, count: 0 };
    map.set(key, fresh);
    return fresh;
  }
  return current;
}

function cleanRateLimitMaps(now: number) {
  for (const map of [emailSendBuckets, ipSendBuckets]) {
    for (const [key, bucket] of map) {
      if (now - bucket.windowStartedAt >= SEND_WINDOW_MS) map.delete(key);
    }
    // Keep the best-effort per-process limiter bounded during abusive traffic.
    if (map.size > 10_000) map.clear();
  }
}

function clearChallenge(response: NextResponse) {
  response.cookies.set(BOOKING_OTP_CHALLENGE_COOKIE, '', { path: '/', maxAge: 0 });
}

function clearVerified(response: NextResponse) {
  response.cookies.set(BOOKING_EMAIL_VERIFIED_COOKIE, '', { path: '/', maxAge: 0 });
}

function cookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge,
  };
}

function isSameOrigin(request: NextRequest) {
  const origin = request.headers.get('origin');
  return !origin || origin === request.nextUrl.origin;
}

/** POST /api/booking/otp — send or verify a booking email one-time code. */
export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: 'Request could not be verified.' }, { status: 403 });
  }

  let body: { action?: string; email?: string; code?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Please submit a valid request.' }, { status: 400 });
  }

  const email = String(body.email || '').trim().toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ error: 'Enter a valid email address first.' }, { status: 400 });
  }

  const secret = getBookingOtpSecret();
  if (!secret) {
    return NextResponse.json(
      { error: 'Email verification is not configured yet. Please try again later.', code: 'OTP_NOT_CONFIGURED' },
      { status: 503 }
    );
  }

  if (body.action === 'send') {
    if (!isSmtpConfigured()) {
      return NextResponse.json(
        { error: 'Email verification is not configured yet. Please try again later.', code: 'SMTP_NOT_CONFIGURED' },
        { status: 503 }
      );
    }

    const now = Date.now();
    const existing = readBookingToken<BookingOtpChallenge>(request.cookies.get(BOOKING_OTP_CHALLENGE_COOKIE)?.value, secret);
    const priorForEmail = existing?.version === 1 && existing.email === email ? existing : null;
    if (priorForEmail) {
      if (priorForEmail.expiresAt > now) {
        const waitMs = RESEND_COOLDOWN_MS - (now - priorForEmail.sentAt);
        if (waitMs > 0) {
          return NextResponse.json(
            { error: `Please wait ${Math.ceil(waitMs / 1000)} seconds before requesting another code.`, retryAfter: Math.ceil(waitMs / 1000) },
            { status: 429 }
          );
        }
      }
      if (priorForEmail.sendsInWindow >= MAX_SENDS_PER_EMAIL_WINDOW && now - priorForEmail.rateWindowStartedAt < SEND_WINDOW_MS) {
        return NextResponse.json({ error: 'Too many verification codes requested. Please try again in an hour.' }, { status: 429 });
      }
    }

    cleanRateLimitMaps(now);
    const forwardedFor = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
    const ip = forwardedFor || request.headers.get('x-real-ip') || 'unknown';
    const emailBucket = getSendBucket(emailSendBuckets, email, now);
    const ipBucket = getSendBucket(ipSendBuckets, ip, now);
    if (emailBucket.count >= MAX_SENDS_PER_EMAIL_WINDOW || ipBucket.count >= MAX_SENDS_PER_IP_WINDOW) {
      return NextResponse.json({ error: 'Too many verification codes requested. Please try again later.' }, { status: 429 });
    }
    emailBucket.count += 1;
    ipBucket.count += 1;

    const code = String(randomInt(0, 1_000_000)).padStart(6, '0');
    const nonce = randomBytes(16).toString('hex');
    const rateWindowStartedAt = priorForEmail && now - priorForEmail.rateWindowStartedAt < SEND_WINDOW_MS
      ? priorForEmail.rateWindowStartedAt
      : now;
    const sendsInWindow = priorForEmail && now - priorForEmail.rateWindowStartedAt < SEND_WINDOW_MS
      ? priorForEmail.sendsInWindow + 1
      : 1;
    const challenge: BookingOtpChallenge = {
      version: 1,
      email,
      codeDigest: createBookingOtpDigest(email, code, nonce, secret),
      nonce,
      expiresAt: now + BOOKING_OTP_TTL_MS,
      attempts: 0,
      sentAt: now,
      rateWindowStartedAt,
      sendsInWindow,
    };

    const sendResult = await sendOtpEmail(email, code);
    if (!sendResult.success) {
      console.error('Booking OTP email delivery failed:', sendResult.error);
      return NextResponse.json({ error: 'We could not send the verification email. Please try again shortly.' }, { status: 502 });
    }

    const response = NextResponse.json({ success: true, message: 'Verification code sent.' });
    response.cookies.set(BOOKING_OTP_CHALLENGE_COOKIE, signBookingToken(challenge, secret), cookieOptions(60 * 60));
    clearVerified(response);
    return response;
  }

  if (body.action === 'verify') {
    const challenge = readBookingToken<BookingOtpChallenge>(request.cookies.get(BOOKING_OTP_CHALLENGE_COOKIE)?.value, secret);
    const now = Date.now();
    if (!challenge || challenge.version !== 1) {
      const response = NextResponse.json({ error: 'That code has expired. Request a new one and try again.' }, { status: 400 });
      clearChallenge(response);
      return response;
    }
    if (challenge.email !== email) {
      return NextResponse.json({ error: 'That code was sent to a different email address.' }, { status: 400 });
    }
    if (challenge.expiresAt <= now) {
      challenge.attempts = BOOKING_OTP_MAX_ATTEMPTS;
      const response = NextResponse.json({ error: 'That code has expired. Request a new one and try again.' }, { status: 400 });
      response.cookies.set(BOOKING_OTP_CHALLENGE_COOKIE, signBookingToken(challenge, secret), cookieOptions(60 * 60));
      return response;
    }
    if (challenge.attempts >= BOOKING_OTP_MAX_ATTEMPTS) {
      return NextResponse.json({ error: 'Too many incorrect attempts. Request a new code.' }, { status: 429 });
    }

    const code = String(body.code || '').trim();
    if (!/^\d{6}$/.test(code) || !bookingOtpDigestMatches(
      challenge.codeDigest,
      createBookingOtpDigest(email, code, challenge.nonce, secret)
    )) {
      const attempts = challenge.attempts + 1;
      const response = NextResponse.json(
        { error: attempts >= BOOKING_OTP_MAX_ATTEMPTS ? 'Too many incorrect attempts. Request a new code.' : 'That code is incorrect. Please check it and try again.', attemptsRemaining: Math.max(0, BOOKING_OTP_MAX_ATTEMPTS - attempts) },
        { status: attempts >= BOOKING_OTP_MAX_ATTEMPTS ? 429 : 400 }
      );
      challenge.attempts = attempts;
      response.cookies.set(
        BOOKING_OTP_CHALLENGE_COOKIE,
        signBookingToken(challenge, secret),
        cookieOptions(60 * 60)
      );
      return response;
    }

    const verified: BookingEmailVerification = {
      version: 1,
      email,
      verifiedAt: now,
      expiresAt: now + BOOKING_EMAIL_VERIFIED_TTL_MS,
    };
    const response = NextResponse.json({ success: true, message: 'Email verified. You can confirm your booking.' });
    response.cookies.set(BOOKING_EMAIL_VERIFIED_COOKIE, signBookingToken(verified, secret), cookieOptions(Math.ceil(BOOKING_EMAIL_VERIFIED_TTL_MS / 1000)));
    // Keep the signed send counter for the rest of its hourly window, but make
    // this code unusable for another verification attempt.
    challenge.attempts = BOOKING_OTP_MAX_ATTEMPTS;
    response.cookies.set(BOOKING_OTP_CHALLENGE_COOKIE, signBookingToken(challenge, secret), cookieOptions(60 * 60));
    return response;
  }

  return NextResponse.json({ error: 'Choose whether to send or verify your code.' }, { status: 400 });
}
