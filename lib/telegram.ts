/**
 * Telegram Bot Notification Utility
 * Sends instant notifications for contact submissions and meeting bookings.
 */

function escapeHtml(text: string = ''): string {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function isTelegramConfigured(): boolean {
  return Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID);
}

/**
 * Send raw HTML message to configured Telegram Chat
 */
export async function sendTelegramMessage(htmlMessage: string): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!token || !chatId) {
    console.info('[Telegram] Bot token or Chat ID not configured. Skipping notification.');
    return false;
  }

  try {
    const url = `https://api.telegram.org/bot${token}/sendMessage`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: htmlMessage,
        parse_mode: 'HTML',
        disable_web_page_preview: false,
      }),
    });

    const data = await res.json();
    if (!res.ok || !data.ok) {
      console.error('[Telegram] API error:', data);
      return false;
    }

    return true;
  } catch (error) {
    console.error('[Telegram] Failed to send message:', error);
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

  const text = [
    `📬 <b>New Contact Form Submission!</b>`,
    ``,
    `👤 <b>Name:</b> ${escapeHtml(name)}`,
    `📧 <b>Email:</b> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>`,
    mobile ? `📱 <b>Mobile:</b> <a href="tel:${escapeHtml(mobile)}">${escapeHtml(mobile)}</a>` : null,
    subject ? `🏷️ <b>Subject:</b> ${escapeHtml(subject)}` : null,
    ``,
    `💬 <b>Message:</b>`,
    `<i>${escapeHtml(message)}</i>`,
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

  const text = [
    `🎉 <b>New Consultation Call Booked!</b>`,
    ``,
    `👤 <b>Client:</b> ${escapeHtml(name)}`,
    `📧 <b>Email:</b> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>`,
    phone ? `📱 <b>Phone:</b> <a href="tel:${escapeHtml(phone)}">${escapeHtml(phone)}</a>` : null,
    `🏢 <b>Business:</b> ${escapeHtml(businessName)} (${escapeHtml(businessCategory)})`,
    `🛠️ <b>Need:</b> ${escapeHtml(serviceNeed)}`,
    `🎯 <b>Goal:</b> ${escapeHtml(businessGoal)}`,
    `💰 <b>Budget:</b> ${escapeHtml(budgetRange)} | <b>Timeline:</b> ${escapeHtml(targetStart)}`,
    ``,
    `📅 <b>Scheduled For:</b> <b>${escapeHtml(whenLabel || 'Upcoming')}</b> (${timeZone || 'IST'})`,
    meetLink ? `🔗 <b>Google Meet:</b> <a href="${meetLink}">${meetLink}</a>` : null,
    ``,
    paymentStatus ? `💳 <b>Payment:</b> ${escapeHtml(paymentStatus)} ${paymentAmount ? `(₹${paymentAmount})` : ''}` : null,
    paymentId ? `🧾 <b>Payment ID:</b> <code>${escapeHtml(paymentId)}</code>` : null,
    couponCode ? `🏷️ <b>Coupon Code:</b> <code>${escapeHtml(couponCode.toUpperCase())}</code>` : null,
    ``,
    `⏰ <i>Booked at ${now} IST</i>`,
  ]
    .filter(Boolean)
    .join('\n');

  return sendTelegramMessage(text);
}
