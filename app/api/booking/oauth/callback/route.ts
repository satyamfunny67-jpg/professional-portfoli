import { NextResponse } from 'next/server';
import { google } from 'googleapis';

import crypto from 'node:crypto';

export const dynamic = 'force-dynamic';

/** Receives the Google consent redirect and prints the refresh token. Strictly disabled in production. */
export async function GET(req: Request) {
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'OAuth callback route is disabled in production.' }, { status: 403 });
  }

  const { searchParams } = new URL(req.url);
  const secret = process.env.BOOKING_SETUP_SECRET;
  const code = searchParams.get('code');

  if (!secret) return NextResponse.json({ error: 'Setup route disabled.' }, { status: 404 });

  const suppliedState = searchParams.get('state') || '';
  const isStateValid = crypto.timingSafeEqual(
    crypto.createHash('sha256').update(suppliedState).digest(),
    crypto.createHash('sha256').update(secret).digest()
  );

  if (!isStateValid) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  if (!code) return NextResponse.json({ error: 'Missing authorization code.' }, { status: 400 });

  try {
    const oauth2 = new google.auth.OAuth2(
      process.env.GOOGLE_OAUTH_CLIENT_ID,
      process.env.GOOGLE_OAUTH_CLIENT_SECRET,
      process.env.GOOGLE_OAUTH_REDIRECT_URI || 'http://localhost:3000/api/booking/oauth/callback'
    );
    const { tokens } = await oauth2.getToken(code);

    if (!tokens.refresh_token) {
      return new NextResponse(
        'Google did not return a refresh token. Remove this app at https://myaccount.google.com/permissions and try again.',
        { status: 400, headers: { 'Content-Type': 'text/plain' } }
      );
    }

    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Booking setup complete</title>
<style>body{font-family:system-ui,sans-serif;background:#fffdfa;color:#18213b;padding:48px;max-width:760px;margin:auto}
code{display:block;background:#18213b;color:#9ef;padding:18px;border-radius:12px;word-break:break-all;margin:18px 0;font-size:14px}
h1{font-size:26px}</style></head><body>
<h1>✓ Refresh token generated</h1>
<p>Add this line to <b>.env.local</b>, then restart the dev server and delete <code style="display:inline;background:none;color:#ff6d61;padding:0">BOOKING_SETUP_SECRET</code>.</p>
<code>GOOGLE_OAUTH_REFRESH_TOKEN=${tokens.refresh_token}</code>
<p>Bookings on your site will now create real Google Calendar events with Meet links.</p>
</body></html>`;

    return new NextResponse(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  } catch (error: any) {
    console.error('OAuth callback failed:', error);
    return NextResponse.json({ error: 'Token exchange failed.', details: error.message }, { status: 500 });
  }
}
