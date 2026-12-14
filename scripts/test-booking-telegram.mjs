import fs from 'fs';
import path from 'path';

const envPath = path.resolve(process.cwd(), '.env');
const envVars = {};

if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  for (const line of envContent.split('\n')) {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#') && trimmed.includes('=')) {
      const idx = trimmed.indexOf('=');
      const key = trimmed.substring(0, idx).trim();
      const val = trimmed.substring(idx + 1).trim();
      envVars[key] = val;
    }
  }
}

const token = (envVars.TELEGRAM_BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN || '').trim();
const chatId = (envVars.TELEGRAM_CHAT_ID || process.env.TELEGRAM_CHAT_ID || '').trim();

const now = new Date().toLocaleString('en-IN', {
  timeZone: 'Asia/Kolkata',
  dateStyle: 'medium',
  timeStyle: 'short',
});

const text = [
  `🎉 <b>New Consultation Call Booked! (TEST ALERT)</b>`,
  ``,
  `👤 <b>Client:</b> Uttam Bhartiya (Test Booking)`,
  `📧 <b>Email:</b> <a href="mailto:infotechukb@gmail.com">infotechukb@gmail.com</a>`,
  `🏢 <b>Business:</b> NextGen AI (Technology / startup)`,
  `🛠️ <b>Need:</b> Websites &amp; Web Applications`,
  `🎯 <b>Goal:</b> Build MVP SaaS application with Next.js &amp; AI integration`,
  `💰 <b>Budget:</b> ₹50,000–₹1L | <b>Timeline:</b> Within a month`,
  ``,
  `📅 <b>Scheduled For:</b> <b>Monday, 6 October 2026 at 4:00 PM</b> (Asia/Kolkata)`,
  `🔗 <b>Google Meet:</b> <a href="https://meet.google.com/abc-defg-hij">https://meet.google.com/abc-defg-hij</a>`,
  ``,
  `💳 <b>Payment:</b> PAID (₹499)`,
  `🧾 <b>Payment ID:</b> <code>pay_TEST1234567890</code>`,
  `🏷️ <b>Coupon Code:</b> <code>SAVE50</code>`,
  ``,
  `⏰ <i>Booked at ${now} IST</i>`,
].join('\n');

try {
  const url = `https://api.telegram.org/bot${token}/sendMessage`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: 'HTML',
    }),
  });

  const data = await res.json();
  if (res.ok && data.ok) {
    console.log('✅ SUCCESS! Booking test alert sent to Telegram successfully.');
    console.log('Message ID:', data.result.message_id);
  } else {
    console.error('❌ FAILED to send booking test message:', data);
  }
} catch (err) {
  console.error('❌ Exception occurred:', err);
}
