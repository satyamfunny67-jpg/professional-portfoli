import { cookies } from 'next/headers';
import crypto from 'node:crypto';

export function getAdminAuthToken(): string {
  const secret = process.env.ADMIN_PASSWORD || 'fallback-portfolio-secret';
  const email = process.env.ADMIN_EMAIL || 'admin';
  const hmac = crypto.createHmac('sha256', secret).update(`admin:${email}`).digest('hex');
  return `auth_${hmac}`;
}

export function checkAdminAuth(): boolean {
  const token = cookies().get('admin_auth')?.value;
  if (!token) return false;
  return token === getAdminAuthToken();
}

export function verifyAuth(): void {
  if (!checkAdminAuth()) {
    throw new Error('Unauthorized');
  }
}
