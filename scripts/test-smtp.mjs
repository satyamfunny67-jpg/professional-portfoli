import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// Simple dotenv loader to read .env and .env.local without external deps
function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf-8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
}

// Load env files in priority order
loadEnvFile(path.join(rootDir, '.env.local'));
loadEnvFile(path.join(rootDir, '.env'));

console.log('='.repeat(60));
console.log('  SMTP Configuration Diagnostic & Test Tool');
console.log('='.repeat(60));

const host = (process.env.SMTP_HOST || '').trim();
const rawPort = (process.env.SMTP_PORT || '587').trim();
const port = Number(rawPort);
const rawSecure = (process.env.SMTP_SECURE || '').trim().toLowerCase();
const secure = rawSecure === 'true' || (rawSecure === '' && port === 465);
const user = (process.env.SMTP_USER || '').trim();
const pass = (process.env.SMTP_PASS || '').trim();
const from = (process.env.SMTP_FROM || user || '').trim();
const fromName = (process.env.SMTP_FROM_NAME || process.env.BOOKING_HOST_NAME || 'Uttam Kumar Bhartiya').trim();
const otpSecret = (process.env.BOOKING_OTP_SECRET || '').trim();

console.log('\n[1] Checking Environment Variables:');
console.log(`  SMTP_HOST:          ${host ? `\x1b[32m${host}\x1b[0m` : '\x1b[31m[MISSING]\x1b[0m'}`);
console.log(`  SMTP_PORT:          ${port ? `\x1b[32m${port}\x1b[0m` : '\x1b[31m[INVALID]\x1b[0m'}`);
console.log(`  SMTP_SECURE:        \x1b[32m${secure}\x1b[0m (port 465=SSL/TLS, port 587=STARTTLS)`);
console.log(`  SMTP_USER:          ${user ? `\x1b[32m${user}\x1b[0m` : '\x1b[31m[MISSING]\x1b[0m'}`);
console.log(`  SMTP_PASS:          ${pass ? '\x1b[32m[SET - ' + pass.length + ' chars]\x1b[0m' : '\x1b[31m[MISSING]\x1b[0m'}`);
console.log(`  SMTP_FROM:          ${from ? `\x1b[32m${from}\x1b[0m` : '\x1b[33m[DEFAULTS TO USER]\x1b[0m'}`);
console.log(`  SMTP_FROM_NAME:     \x1b[32m${fromName}\x1b[0m`);
console.log(`  BOOKING_OTP_SECRET: ${otpSecret && otpSecret.length >= 32 ? `\x1b[32m[VALID - ${otpSecret.length} chars]\x1b[0m` : '\x1b[31m[MISSING or < 32 chars]\x1b[0m'}`);

if (!host || !user || !pass) {
  console.log('\n\x1b[33mNotice: SMTP variables are not fully filled in yet.\x1b[0m');
  console.log('Please open your .env file and fill in:');
  if (!host) console.log('  - SMTP_HOST (e.g., smtp.gmail.com)');
  if (!user) console.log('  - SMTP_USER (e.g., your-email@gmail.com)');
  if (!pass) console.log('  - SMTP_PASS (e.g., your 16-character Google App Password)');
  console.log('\nAfter filling these values, rerun this test using:');
  console.log('  npm run test:smtp [optional-email-to-send-test-to]');
  process.exit(0);
}

if (!otpSecret || otpSecret.length < 32) {
  console.log('\n\x1b[31mWarning: BOOKING_OTP_SECRET must be at least 32 characters.\x1b[0m');
}

console.log('\n[2] Connecting to SMTP Server...');

const transporter = nodemailer.createTransport({
  host,
  port,
  secure,
  auth: { user, pass },
  connectionTimeout: 15000,
  greetingTimeout: 10000,
  socketTimeout: 20000,
});

try {
  await transporter.verify();
  console.log('\x1b[32m✓ SMTP connection and authentication successful!\x1b[0m');
} catch (err) {
  console.error('\n\x1b[31m✗ SMTP connection or authentication failed:\x1b[0m');
  console.error(`  Error code:    ${err.code || 'N/A'}`);
  console.error(`  Response code: ${err.responseCode || 'N/A'}`);
  console.error(`  Message:       ${err.message}`);
  if (host.includes('gmail.com')) {
    console.log('\n\x1b[36mTip for Gmail users:\x1b[0m');
    console.log('1. Standard Gmail passwords do not work with SMTP.');
    console.log('2. You must have 2-Step Verification enabled: https://myaccount.google.com/security');
    console.log('3. Generate an App Password: https://myaccount.google.com/apppasswords');
    console.log('4. Paste the 16-character App Password as SMTP_PASS in .env.');
  }
  process.exit(1);
}

// Check if an email address was provided to send a test message
const targetEmail = process.argv[2];
if (targetEmail) {
  console.log(`\n[3] Sending verification email to ${targetEmail}...`);
  const sampleCode = String(Math.floor(100000 + Math.random() * 900000));
  try {
    const info = await transporter.sendMail({
      from: `"${fromName}" <${from}>`,
      to: targetEmail,
      replyTo: from,
      subject: 'Welcome - verification code',
      text: `Welcome to Uttam!\n\nYour verification code is:\n\n${sampleCode}\n\nThis code will expire in 10 minutes.`,
    });
    console.log(`\x1b[32m✓ Plain text verification email sent! Message ID: ${info.messageId}\x1b[0m`);
  } catch (sendErr) {
    console.error('\n\x1b[31m✗ Failed to send email:\x1b[0m', sendErr.message);
    process.exit(1);
  }
} else {
  console.log('\n\x1b[36mTip: To send a real test email, run:\x1b[0m');
  console.log('  npm run test:smtp your-email@gmail.com');
}

console.log('\n' + '='.repeat(60));
console.log('  SMTP is ready for booking OTP verification!');
console.log('='.repeat(60));
