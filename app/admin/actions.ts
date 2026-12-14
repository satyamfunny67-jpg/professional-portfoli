'use server';

import { cookies, headers } from 'next/headers';
import crypto from 'node:crypto';
import { revalidatePath, revalidateTag } from 'next/cache';
import {
  markContactRepliedServer,
  markMultipleContactsRepliedServer,
  deleteContactsServer,
  syncPreviouslyDeletedContactsServer,
} from '../../lib/contacts-store';
import {
  syncPreviouslyDeletedBookingsServer,
  markMultipleBookingsStatusServer,
} from '../../lib/bookings-store';
import {
  updateBookingStatusInSheet,
  deleteBookingFromSheet,
  deleteMultipleBookingsFromSheet,
  invalidateMemoryCache,
} from '../../lib/google-sheets';
import {
  getCouponsList,
  createCoupon,
  updateCoupon,
  toggleCouponActive,
  deleteCoupon,
  syncCouponsWithSheet,
  CouponItem,
} from '../../lib/coupons';
import { getAdminAuthToken, verifyAuth } from '../../lib/admin-auth';
import { checkRateLimit } from '../../lib/rate-limiter';

export async function login(formData: FormData) {
  const reqHeaders = headers();
  const forwarded = reqHeaders.get('x-forwarded-for');
  const realIp = reqHeaders.get('x-real-ip');
  const ip = forwarded?.split(',')[0]?.trim() || realIp || 'admin-client';

  // Rate limit: Max 5 login attempts per 15 minutes per IP
  const rateLimit = checkRateLimit(`admin_login:${ip}`, 5, 15 * 60_000);
  if (!rateLimit.allowed) {
    return {
      error: `Too many failed attempts. Please wait ${rateLimit.resetSeconds} seconds before trying again.`,
    };
  }

  const emailInput = String(formData.get('email') || '').trim();
  const passwordInput = String(formData.get('password') || '');

  const envEmail = process.env.ADMIN_EMAIL?.trim();
  const envPassword = process.env.ADMIN_PASSWORD;

  if (!envEmail || !envPassword) {
    console.error('[admin] ADMIN_EMAIL or ADMIN_PASSWORD is missing in server environment.');
    return { error: 'Authentication is not configured on this server.' };
  }

  // Constant-time comparison using fixed-length SHA-256 hashes
  const inputEmailHash = crypto.createHash('sha256').update(emailInput).digest();
  const targetEmailHash = crypto.createHash('sha256').update(envEmail).digest();
  const emailValid = crypto.timingSafeEqual(inputEmailHash, targetEmailHash);

  const inputPassHash = crypto.createHash('sha256').update(passwordInput).digest();
  const targetPassHash = crypto.createHash('sha256').update(envPassword).digest();
  const passValid = crypto.timingSafeEqual(inputPassHash, targetPassHash);

  if (emailValid && passValid) {
    cookies().set('admin_auth', getAdminAuthToken(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 1 week
    });
    return { success: true };
  } else {
    // Artificial 600ms jitter to prevent timing leaks
    await new Promise((resolve) => setTimeout(resolve, 600));
    return { error: 'Invalid credentials.' };
  }
}

export async function logout() {
  cookies().delete('admin_auth');
}

export async function refreshContactsData() {
  verifyAuth();
  invalidateMemoryCache();
  await Promise.allSettled([
    syncPreviouslyDeletedContactsServer(),
    syncPreviouslyDeletedBookingsServer(),
    syncCouponsWithSheet(),
  ]);
  revalidateTag('sheet-contacts');
  revalidateTag('sheet-visitors');
  revalidateTag('sheet-coupons');
  revalidateTag('sheet-bookings');
  revalidatePath('/admin');
  return { success: true };
}

export async function syncCouponsAction() {
  verifyAuth();
  try {
    const res = await syncCouponsWithSheet();
    revalidateTag('sheet-coupons');
    revalidatePath('/admin');
    return res;
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to sync coupons with Google Sheets' };
  }
}


export async function toggleContactReplied(id: string, replied: boolean) {
  verifyAuth();
  await markContactRepliedServer(id, replied);
  revalidatePath('/admin');
  return { success: true };
}

export async function deleteContactAction(id: string) {
  verifyAuth();
  try {
    await deleteContactsServer([id]);
    revalidateTag('sheet-contacts');
    revalidatePath('/admin');
    return { success: true as const };
  } catch (error) {
    return {
      success: false as const,
      error: error instanceof Error ? error.message : 'Failed to delete the contact from Google Sheets.',
    };
  }
}

export async function deleteMultipleContactsAction(ids: string[]) {
  verifyAuth();
  try {
    await deleteContactsServer(ids);
    revalidateTag('sheet-contacts');
    revalidatePath('/admin');
    return { success: true as const };
  } catch (error) {
    return {
      success: false as const,
      error: error instanceof Error ? error.message : 'Failed to delete contact messages from Google Sheets.',
    };
  }
}

export async function markMultipleContactsRepliedAction(ids: string[], replied: boolean) {
  verifyAuth();
  await markMultipleContactsRepliedServer(ids, replied);
  revalidatePath('/admin');
  return { success: true };
}

/* ──────── Coupon Server Actions ──────── */

export async function getCouponsAction(): Promise<CouponItem[]> {
  verifyAuth();
  return await getCouponsList();
}

export async function createCouponAction(data: {
  code: string;
  type: 'percent' | 'flat';
  value: number;
  description?: string;
  isActive?: boolean;
  expiresAt?: string | null;
  maxUses?: number | null;
}) {
  verifyAuth();
  try {
    const result = await createCoupon(data);
    if (result.success) {
      revalidateTag('sheet-coupons');
      revalidatePath('/admin');
      revalidatePath('/api/booking/coupon');
      return { success: true, coupon: result.coupon };
    }
    return { success: false, error: result.error || 'Failed to create coupon.' };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Server error creating coupon.' };
  }
}

export async function updateCouponAction(
  id: string,
  updates: {
    code?: string;
    type?: 'percent' | 'flat';
    value?: number;
    description?: string;
    isActive?: boolean;
    expiresAt?: string | null;
    maxUses?: number | null;
  }
) {
  verifyAuth();
  try {
    const result = await updateCoupon(id, updates);
    if (result.success) {
      revalidateTag('sheet-coupons');
      revalidatePath('/admin');
      revalidatePath('/api/booking/coupon');
      return { success: true, coupon: result.coupon };
    }
    return { success: false, error: result.error || 'Failed to update coupon.' };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Server error updating coupon.' };
  }
}

export async function toggleCouponActiveAction(id: string, forceActive?: boolean) {
  verifyAuth();
  try {
    const result = await toggleCouponActive(id, forceActive);
    if (result.success) {
      revalidateTag('sheet-coupons');
      revalidatePath('/admin');
      revalidatePath('/api/booking/coupon');
      return { success: true, coupon: result.coupon };
    }
    return { success: false, error: result.error || 'Failed to toggle coupon state.' };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Server error toggling coupon.' };
  }
}

export async function deleteCouponAction(id: string) {
  verifyAuth();
  try {
    const result = await deleteCoupon(id);
    if (result.success) {
      revalidateTag('sheet-coupons');
      revalidatePath('/admin');
      revalidatePath('/api/booking/coupon');
      return { success: true };
    }
    return { success: false, error: result.error || 'Failed to delete coupon.' };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Server error deleting coupon.' };
  }
}

/* ──────── Meeting Booking Server Actions ──────── */

export async function toggleMeetingStatusAction(
  id: string,
  status: 'pending' | 'completed',
  identifier?: { start?: string; email?: string; bookedAt?: string }
) {
  verifyAuth();
  try {
    const res = await updateBookingStatusInSheet(id, status, identifier);
    revalidateTag('sheet-bookings');
    revalidatePath('/admin');
    return { success: true, res };
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to update meeting status in Google Sheet' };
  }
}

export async function deleteMeetingAction(
  id: string,
  identifier?: { start?: string; email?: string; bookedAt?: string }
) {
  verifyAuth();
  try {
    const res = await deleteBookingFromSheet(id, identifier);
    revalidateTag('sheet-bookings');
    revalidatePath('/admin');
    return { success: true, res };
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to delete meeting from Google Sheet' };
  }
}

export async function deleteMultipleMeetingsAction(ids: string[]) {
  verifyAuth();
  try {
    const res = await deleteMultipleBookingsFromSheet(ids);
    revalidateTag('sheet-bookings');
    revalidatePath('/admin');
    return { success: true, res };
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to delete meetings from Google Sheet' };
  }
}

export async function updateMultipleMeetingsStatusAction(ids: string[], status: 'pending' | 'completed') {
  verifyAuth();
  try {
    const res = await markMultipleBookingsStatusServer(ids, status);
    revalidateTag('sheet-bookings');
    revalidatePath('/admin');
    return { success: true, res };
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to update meetings status' };
  }
}

