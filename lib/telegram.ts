import fs from 'fs';
import path from 'path';

/**
 * Telegram Bot Notification Utility
 * Sends instant notifications for contact submissions and meeting bookings.
 */

function cleanEnv(val?: string): string {
  if (!val) return '';
  return val.trim().replace(/^["'](.*)["']$/, '$1').trim();
}

function escapeHtml(text: any = ''): string {
  if (text === null || text === undefined) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHtml(html: string): string {
  return String(html || '')
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

export function getTelegramConfig(): { token: string; chatId: string } {
  let token = '';
  let chatId = '';

  // 1. Read directly from .env.local or .env files on disk first
  // so any updates to .env take effect immediately without requiring a full server restart
  try {
    const envPaths = [
      path.resolve(process.cwd(), '.env.local'),
      path.resolve(process.cwd(), '.env'),
    ];

    for (const envFile of envPaths) {
      if (fs.existsSync(envFile)) {
        const lines = fs.readFileSync(envFile, 'utf8').split(/\r?\n/);
        for (const line of lines) {
          const trimmed = line.trim();
          if (trimmed && !trimmed.startsWith('#') && trimmed.includes('=')) {
            const idx = trimmed.indexOf('=');
            const k = trimmed.substring(0, idx).trim();
            const v = cleanEnv(trimmed.substring(idx + 1));
            if (k === 'TELEGRAM_BOT_TOKEN' && v && !token) token = v;
            if (k === 'TELEGRAM_CHAT_ID' && v && !chatId) chatId = v;
          }
        }
      }
      if (token && chatId) break;
    }
  } catch (err) {
    console.warn('[Telegram] Could not read env from disk:', err);
  }

  // 2. Fallback to process.env
  if (!token) token = cleanEnv(process.env.TELEGRAM_BOT_TOKEN);
  if (!chatId) chatId = cleanEnv(process.env.TELEGRAM_CHAT_ID);

  return { token, chatId };
}

export function isTelegramConfigured(): boolean {
  const { token, chatId } = getTelegramConfig();
  return Boolean(token && chatId);
}

/**
 * Send HTML message to configured Telegram Chat with automatic plain-text fallback
 */
export async function sendTelegramMessage(htmlMessage: string): Promise<boolean> {
  const { token, chatId } = getTelegramConfig();

  if (!token || !chatId) {
    console.error('[Telegram] ⚠️ Bot token or Chat ID not configured. Skipping notification. Token exists:', Boolean(token), 'ChatId exists:', Boolean(chatId));
    return false;
  }

  const maskedToken = token.length > 15 ? `${token.slice(0, 10)}...${token.slice(-5)} (len: ${token.length})` : '[short token]';
  console.info(`[Telegram] Transmitting notification with Bot Token: ${maskedToken} -> Chat ID: ${chatId}`);

  // Telegram limit is 4096 characters. Truncate safely if needed.
  let messageToSend = htmlMessage;
  if (messageToSend.length > 4000) {
    messageToSend = messageToSend.slice(0, 3950) + '\n\n<i>[Message truncated...]</i>';
  }

  const url = `https://api.telegram.org/bot${token}/sendMessage`;

  try {
    // 1. Try sending with HTML formatting
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: messageToSend,
        parse_mode: 'HTML',
        disable_web_page_preview: false,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);
    const data = await res.json().catch(() => ({}));

    if (res.ok && data.ok) {
      console.info('✅ [Telegram] Notification delivered successfully! Message ID:', data.result?.message_id);
      return true;
    }

    console.warn('⚠️ [Telegram] HTML send failed, attempting plain-text fallback. Telegram API returned:', data);

    // 2. Fallback: Send plain text (strip HTML tags) in case of entity parse error
    const plainText = stripHtml(messageToSend);
    const fallbackRes = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: plainText,
        disable_web_page_preview: false,
      }),
    });

    const fallbackData = await fallbackRes.json().catch(() => ({}));
    if (fallbackRes.ok && fallbackData.ok) {
      console.info('✅ [Telegram] Fallback notification delivered successfully! Message ID:', fallbackData.result?.message_id);
      return true;
    }

    console.error('❌ [Telegram] Failed to send fallback message:', fallbackData);
    return false;
  } catch (error) {
    console.error('❌ [Telegram] Network exception while sending notification:', error);
    return false;
  }
}

/**
 * Send Contact Us Form Notification
 */
export async function notifyTelegramContact({
  name,
  email,
  mobile,
  subject,
  message,
}: {
  name: string;
  email: string;
  mobile?: string;
  subject?: string;
  message: string;
}): Promise<boolean> {
  const now = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMobile = mobile ? escapeHtml(mobile) : '';
  const safeSubject = subject ? escapeHtml(subject) : '';
  const safeMessage = escapeHtml(message);

  const text = [
    `📬 <b>New Contact Form Submission!</b>`,
    ``,
    `👤 <b>Name:</b> ${safeName}`,
    `📧 <b>Email:</b> <a href="mailto:${safeEmail}">${safeEmail}</a>`,
    safeMobile ? `📱 <b>Mobile:</b> <a href="tel:${safeMobile}">${safeMobile}</a>` : null,
    safeSubject ? `🏷️ <b>Subject:</b> ${safeSubject}` : null,
    ``,
    `💬 <b>Message:</b>`,
    `<i>${safeMessage}</i>`,
    ``,
    `⏰ <i>${now} IST</i>`,
  ]
    .filter(Boolean)
    .join('\n');

  return sendTelegramMessage(text);
}

/**
 * Send Meeting Booking Notification
 */
export async function notifyTelegramBooking({
  name,
  email,
  phone,
  businessCategory,
  businessName,
  serviceNeed,
  businessGoal,
  budgetRange,
  targetStart,
  startIso,
  timeZone,
  meetingLabel,
  meetLink,
  paymentStatus,
  paymentAmount,
  paymentId,
  couponCode,
}: {
  name: string;
  email: string;
  phone?: string;
  businessCategory: string;
  businessName: string;
  serviceNeed: string;
  businessGoal: string;
  budgetRange: string;
  targetStart: string;
  startIso: string;
  timeZone: string;
  meetingLabel?: string;
  meetLink: string;
  paymentStatus?: string;
  paymentAmount?: string | number;
  paymentId?: string;
  couponCode?: string;
}): Promise<boolean> {
  const now = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  let whenLabel = meetingLabel;
  if (!whenLabel && startIso) {
    try {
      const d = new Date(startIso);
      whenLabel = new Intl.DateTimeFormat('en-US', {
        timeZone: timeZone || 'Asia/Kolkata',
        dateStyle: 'full',
        timeStyle: 'short',
      }).format(d);
    } catch {
      whenLabel = startIso;
    }
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = phone ? escapeHtml(phone) : '';
  const safeBusinessName = escapeHtml(businessName);
  const safeBusinessCategory = escapeHtml(businessCategory);
  const safeServiceNeed = escapeHtml(serviceNeed);
  const safeBusinessGoal = escapeHtml(businessGoal);
  const safeBudgetRange = escapeHtml(budgetRange);
  const safeTargetStart = escapeHtml(targetStart);
  const safeWhenLabel = escapeHtml(whenLabel || 'Upcoming');
  const safeTimeZone = escapeHtml(timeZone || 'IST');
  const safeMeetLink = meetLink ? escapeHtml(meetLink) : '';
  const safePaymentStatus = paymentStatus ? escapeHtml(paymentStatus) : '';
  const safePaymentAmount = paymentAmount !== undefined && paymentAmount !== null && paymentAmount !== '' ? escapeHtml(String(paymentAmount)) : '';
  const safePaymentId = paymentId ? escapeHtml(paymentId) : '';
  const safeCouponCode = couponCode ? escapeHtml(couponCode.toUpperCase()) : '';

  const text = [
    `🎉 <b>New Consultation Call Booked!</b>`,
    ``,
    `👤 <b>Client:</b> ${safeName}`,
    `📧 <b>Email:</b> <a href="mailto:${safeEmail}">${safeEmail}</a>`,
    safePhone ? `📱 <b>Phone:</b> <a href="tel:${safePhone}">${safePhone}</a>` : null,
    `🏢 <b>Business:</b> ${safeBusinessName} (${safeBusinessCategory})`,
    `🛠️ <b>Need:</b> ${safeServiceNeed}`,
    `🎯 <b>Goal:</b> ${safeBusinessGoal}`,
    `💰 <b>Budget:</b> ${safeBudgetRange} | <b>Timeline:</b> ${safeTargetStart}`,
    ``,
    `📅 <b>Scheduled For:</b> <b>${safeWhenLabel}</b> (${safeTimeZone})`,
    safeMeetLink ? `🔗 <b>Google Meet:</b> <a href="${safeMeetLink}">${safeMeetLink}</a>` : null,
    ``,
    safePaymentStatus ? `💳 <b>Payment:</b> ${safePaymentStatus} ${safePaymentAmount ? `(₹${safePaymentAmount})` : ''}` : null,
    safePaymentId ? `🧾 <b>Payment ID:</b> <code>${safePaymentId}</code>` : null,
    safeCouponCode ? `🏷️ <b>Coupon Code:</b> <code>${safeCouponCode}</code>` : null,
    ``,
    `⏰ <i>Booked at ${now} IST</i>`,
  ]
    .filter(Boolean)
    .join('\n');

  return sendTelegramMessage(text);
}
