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

console.log('Testing Telegram Bot with .env credentials:');
console.log('Token:', token);
console.log('Chat ID:', chatId);

if (!token || !chatId) {
  console.error('ERROR: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is missing.');
  process.exit(1);
}

const now = new Date().toLocaleString('en-IN', {
  timeZone: 'Asia/Kolkata',
  dateStyle: 'medium',
  timeStyle: 'short',
});

const testMessage = [
  `📬 <b>New Contact Form Submission! (TEST ALERT)</b>`,
  ``,
  `👤 <b>Name:</b> Rahul Sharma`,
  `📧 <b>Email:</b> rahul.sharma@example.com`,
  `📱 <b>Mobile:</b> +91 98765 43210`,
  `🏷️ <b>Subject:</b> Custom Web Application Development`,
  ``,
  `💬 <b>Message:</b>`,
  `<i>Hi Uttam, this is a live test transmission from your portfolio website to verify your Telegram Bot alerts are working perfectly! 🚀</i>`,
  ``,
  `⏰ <i>${now} IST</i>`,
].join('\n');

try {
  const url = `https://api.telegram.org/bot${token}/sendMessage`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: testMessage,
      parse_mode: 'HTML',
    }),
  });

  const data = await res.json();
  if (res.ok && data.ok) {
    console.log('✅ SUCCESS! Message sent to Telegram successfully.');
    console.log('Message ID:', data.result.message_id);
    console.log('Chat Name / Recipient:', data.result.chat.first_name || data.result.chat.title || data.result.chat.username);
  } else {
    console.error('❌ FAILED to send message:', data);
  }
} catch (err) {
  console.error('❌ Exception occurred:', err);
}
