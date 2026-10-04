import { NextResponse } from 'next/server';
import { addContactToSheet } from '../../../lib/google-sheets';
import { notifyTelegramContact } from '../../../lib/telegram';

export async function POST(req: Request) {
  const startedAt = Date.now();
  try {
    const { name, email, mobile, subject, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required' }, { status: 400 });
    }

    const fullMessage = subject ? `[Subject: ${subject}]\n${message}` : message;

    await addContactToSheet(name, email, mobile || '', fullMessage);
    console.info(`[contact] Google Sheets write completed in ${Date.now() - startedAt}ms`);

    // Send instant Telegram notification
    notifyTelegramContact({
      name,
      email,
      mobile: mobile || '',
      subject: subject || '',
      message,
    }).catch((err) => console.error('[contact] Telegram notify error:', err));

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error(`[contact] Request failed after ${Date.now() - startedAt}ms`, error);
    return NextResponse.json({ error: error.message || 'Failed to send message' }, { status: 500 });
  }
}

