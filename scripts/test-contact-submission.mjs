import fs from 'fs';
import path from 'path';

// Read .env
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
      process.env[key] = val;
    }
  }
}

const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
console.log('Sending live test contact form submission...');
console.log('Google Sheets Webhook URL:', webhookUrl ? 'CONFIGURED' : 'NOT FOUND');

// 1. Google Sheets sync
if (webhookUrl) {
  try {
    const sheetRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'addContact',
        name: 'Uttam Bhartiya (Live Test)',
        email: 'infotechukb@gmail.com',
        mobile: '+91 99887 76655',
        message: '[Subject: Next.js Web App Project]\nHey Uttam, testing the live contact form submission to verify Google Sheets and Telegram alerts!',
        timestamp: new Date().toISOString(),
      }),
    });
    console.log('Google Sheets response status:', sheetRes.status);
  } catch (e) {
    console.error('Google Sheets sync error:', e);
  }
}

// 2. Telegram Alert
const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

const now = new Date().toLocaleString('en-IN', {
  timeZone: 'Asia/Kolkata',
  dateStyle: 'medium',
  timeStyle: 'short',
});

const text = [
  `📬 <b>New Contact Form Submission!</b>`,
  ``,
  `👤 <b>Name:</b> Uttam Bhartiya (Live Test)`,
  `📧 <b>Email:</b> <a href="mailto:infotechukb@gmail.com">infotechukb@gmail.com</a>`,
  `📱 <b>Mobile:</b> <a href="tel:+919988776655">+91 99887 76655</a>`,
  `🏷️ <b>Subject:</b> Next.js Web App Project`,
  ``,
  `💬 <b>Message:</b>`,
  `<i>Hey Uttam, testing the live contact form submission to verify Google Sheets and Telegram alerts! 🚀</i>`,
  ``,
  `⏰ <i>${now} IST</i>`,
].join('\n');

try {
  const telRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: 'HTML',
    }),
  });

  const telData = await telRes.json();
  if (telData.ok) {
    console.log('✅ Telegram Notification delivered! Message ID:', telData.result.message_id);
  } else {
    console.error('❌ Telegram error:', telData);
  }
} catch (e) {
  console.error('Telegram error:', e);
}
