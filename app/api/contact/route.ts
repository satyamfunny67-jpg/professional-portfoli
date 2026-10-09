import { NextResponse } from 'next/server';
import { addContactToSheet } from '../../../lib/google-sheets';
import { notifyTelegramContact } from '../../../lib/telegram';
import { checkRateLimit, getClientIp } from '../../../lib/rate-limiter';

export async function POST(req: Request) {
  const startedAt = Date.now();
  try {
    const ip = getClientIp(req);
    // Rate limit: Max 5 messages per 5 minutes per IP
    const limit = checkRateLimit(`contact:${ip}`, 5, 5 * 60_000);
    if (!limit.allowed) {
      console.warn(`[contact] Rate limit exceeded for IP: ${ip}`);
      return NextResponse.json(
        { error: `Too many submissions. Please wait ${limit.resetSeconds} seconds before sending another message.` },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => ({}));

    // Honeypot anti-spam check: if hidden honeypot field is filled, silently drop
    if (body.website_url || body._hp) {
      console.warn(`[contact] Honeypot triggered by IP: ${ip}`);
      return NextResponse.json({ success: true });
    }

    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const mobile = String(body.mobile || body.mobileNumber || body.phone || '').trim();
    const subject = String(body.subject || '').trim();
    const message = String(body.message || '').trim();

    console.info(`[contact] New contact form submission received for: ${email} (${name})`);

    if (!name || !email || !message) {
      console.warn('[contact] Validation failed - missing name, email, or message:', { name, email, hasMessage: Boolean(message) });
      return NextResponse.json({ error: 'Name, email, and message are required' }, { status: 400 });
    }

    const fullMessage = subject ? `[Subject: ${subject}]\n${message}` : message;

    // Concurrently trigger Google Sheets and Telegram notification
    // so that Google Sheets delays or failures NEVER block Telegram notifications!
    const [sheetResult, telegramResult] = await Promise.allSettled([
      addContactToSheet(name, email, mobile, fullMessage),
      notifyTelegramContact({
        name,
        email,
        mobile,
        subject,
        message,
      }),
    ]);

    if (sheetResult.status === 'rejected') {
      console.error('[contact] Google Sheets write failed:', sheetResult.reason);
    } else {
      console.info(`[contact] Google Sheets write completed in ${Date.now() - startedAt}ms`);
    }

    if (telegramResult.status === 'rejected') {
      console.error('[contact] Telegram notify rejected:', telegramResult.reason);
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error(`[contact] Request failed after ${Date.now() - startedAt}ms`, error);
    return NextResponse.json({ error: 'We could not send your message right now. Please try again or reach out via email.' }, { status: 500 });
  }
}
