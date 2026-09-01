import { NextResponse } from 'next/server';
import { google } from 'googleapis';

export const dynamic = 'force-dynamic';

/**
 * One-time helper to mint a Google OAuth refresh token for the booking calendar.
 *
 *   1. Set GOOGLE_OAUTH_CLIENT_ID / GOOGLE_OAUTH_CLIENT_SECRET / GOOGLE_OAUTH_REDIRECT_URI
 *      and BOOKING_SETUP_SECRET in .env.local
 *   2. Visit /api/booking/oauth?secret=YOUR_SECRET and approve access
 *   3. Copy the refresh token it prints into GOOGLE_OAUTH_REFRESH_TOKEN, then restart
 *
 * Remove BOOKING_SETUP_SECRET afterwards to disable this route.
 */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const secret = process.env.BOOKING_SETUP_SECRET;

  if (!secret) {
    return NextResponse.json({ error: 'Setup route disabled.' }, { status: 404 });
  }
  if (searchParams.get('secret') !== secret) {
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
