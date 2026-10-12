import { NextResponse } from 'next/server';
import { google } from 'googleapis';

import crypto from 'node:crypto';

export const dynamic = 'force-dynamic';

/**
 * One-time helper to mint a Google OAuth refresh token for the booking calendar.
 * Strictly disabled in production for security.
 */
export async function GET(req: Request) {
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'OAuth setup route is disabled in production.' }, { status: 403 });
  }

  const { searchParams } = new URL(req.url);
  const secret = process.env.BOOKING_SETUP_SECRET;

  if (!secret) {
    return NextResponse.json({ error: 'Setup route disabled.' }, { status: 404 });
  }

  const suppliedSecret = searchParams.get('secret') || '';
  const isSecretValid = crypto.timingSafeEqual(
    crypto.createHash('sha256').update(suppliedSecret).digest(),
    crypto.createHash('sha256').update(secret).digest()
  );

  if (!isSecretValid) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }
  if (!process.env.GOOGLE_OAUTH_CLIENT_ID || !process.env.GOOGLE_OAUTH_CLIENT_SECRET) {
    return NextResponse.json({ error: 'Set GOOGLE_OAUTH_CLIENT_ID and GOOGLE_OAUTH_CLIENT_SECRET first.' }, { status: 400 });
  }

  const oauth2 = new google.auth.OAuth2(
    process.env.GOOGLE_OAUTH_CLIENT_ID,
    process.env.GOOGLE_OAUTH_CLIENT_SECRET,
    process.env.GOOGLE_OAUTH_REDIRECT_URI || 'http://localhost:3000/api/booking/oauth/callback'
  );

  const url = oauth2.generateAuthUrl({
    access_type: 'offline',
    prompt: 'consent', // forces a refresh_token to be returned
    scope: ['https://www.googleapis.com/auth/calendar'],
    state: secret,
  });

  return NextResponse.redirect(url);
}
