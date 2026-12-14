import Razorpay from 'razorpay';
import crypto from 'crypto';

/**
 * Checks if Razorpay API keys are configured in environment variables.
 */
export function isRazorpayConfigured(): boolean {
  const keyId = process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  return Boolean(keyId && keySecret);
}

/**
 * Returns a configured Razorpay client instance, or null if keys are missing.
 */
export function getRazorpayClient(): Razorpay | null {
  const key_id = process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
  const key_secret = process.env.RAZORPAY_KEY_SECRET;

  if (!key_id || !key_secret) {
    return null;
  }

  return new Razorpay({
    key_id,
    key_secret,
  });
}

/**
 * Returns consultation payment configuration from environment variables.
 */
export function getConsultationConfig() {
  const amountStr = process.env.BOOKING_CONSULTATION_AMOUNT || '2999';
  const amount = Math.max(0, parseInt(amountStr, 10) || 0);
  const currency = (process.env.BOOKING_CURRENCY || 'INR').toUpperCase();
  const configured = isRazorpayConfigured();
  const enabled = configured && amount > 0;

  return {
    configured,
    enabled,
    amount, // In rupees (e.g. 499)
    amountInPaise: Math.round(amount * 100), // In paise (e.g. 49900)
    currency,
    keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID || '',
  };
}

/**
 * Verifies Razorpay HMAC-SHA256 signature for payment confirmation.
 */
export function verifyPaymentSignature({
  orderId,
  paymentId,
  signature,
}: {
  orderId: string;
  paymentId: string;
  signature: string;
}): boolean {
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret || !signature) return false;

  const generatedSignature = crypto
    .createHmac('sha256', secret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');

  const generatedBuf = Buffer.from(generatedSignature, 'utf8');
  const signatureBuf = Buffer.from(signature, 'utf8');

  if (generatedBuf.length !== signatureBuf.length) {
    return false;
  }

  return crypto.timingSafeEqual(generatedBuf, signatureBuf);
}
