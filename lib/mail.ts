import nodemailer, { Transporter } from 'nodemailer';

export interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  fromAddress: string;
  fromName: string;
}

function cleanEnvVal(val?: string): string {
  if (!val) return '';
  return val.trim().replace(/^["'](.*)["']$/, '$1').trim();
}

/**
 * Parses and validates SMTP settings from environment variables.
 */
export function getSmtpConfig(): SmtpConfig | null {
  const host = cleanEnvVal(process.env.SMTP_HOST);
  const user = cleanEnvVal(process.env.SMTP_USER);
  const pass = cleanEnvVal(process.env.SMTP_PASS);
  const fromAddress = cleanEnvVal(process.env.SMTP_FROM) || user;
  const fromName =
    cleanEnvVal(process.env.SMTP_FROM_NAME) ||
    cleanEnvVal(process.env.BOOKING_HOST_NAME) ||
    'Uttam Kumar Bhartiya';

  const rawPort = cleanEnvVal(process.env.SMTP_PORT);
  const port = Number(rawPort || 587);

  const rawSecure = cleanEnvVal(process.env.SMTP_SECURE).toLowerCase();
  const secure = rawSecure === 'true' || (rawSecure === '' && port === 465);

  if (!host || !user || !pass || !fromAddress || !Number.isInteger(port) || port < 1 || port > 65535) {
    return null;
  }

  return {
    host,
    port,
    secure,
    user,
    pass,
    fromAddress,
    fromName,
  };
}

/**
 * Returns true if all necessary SMTP environment variables are present and valid.
 */
export function isSmtpConfigured(): boolean {
  return getSmtpConfig() !== null;
}

/**
 * Initializes a Nodemailer transporter with connection timeouts.
 */
export function createMailTransporter(config?: SmtpConfig | null): Transporter | null {
  const cfg = config || getSmtpConfig();
  if (!cfg) return null;

  return nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    auth: {
      user: cfg.user,
      pass: cfg.pass,
    },
    connectionTimeout: 15000,
    greetingTimeout: 10000,
    socketTimeout: 20000,
  });
}

/**
 * Verifies the connection and authentication with the SMTP server.
 */
export async function verifySmtpConnection(): Promise<{ success: boolean; message: string; error?: any }> {
  const cfg = getSmtpConfig();
  if (!cfg) {
    return {
      success: false,
      message: 'SMTP configuration is incomplete. Check SMTP_HOST, SMTP_PORT, SMTP_USER, and SMTP_PASS.',
    };
  }

  const transporter = createMailTransporter(cfg);
  if (!transporter) {
    return {
      success: false,
      message: 'Failed to create nodemailer transporter.',
    };
  }

  try {
    await transporter.verify();
    return {
      success: true,
      message: `SMTP connection established successfully to ${cfg.host}:${cfg.port} (secure: ${cfg.secure})`,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error?.message || 'SMTP verification failed.',
      error,
    };
  }
}

