import { getContactsMeta, getContactId } from './contacts-store';
import {
  getBookingsMeta,
  getBookingId,
  markBookingStatusServer,
  markMultipleBookingsStatusServer,
  deleteBookingsServer,
  syncPreviouslyDeletedBookingsServer,
} from './bookings-store';
import { getGoogleSheetsWebhookUrl } from './google-sheets-config';

/**
 * Neutralizes potential CSV / Spreadsheet formula injection attacks (CWE-1236).
 * Any cell value starting with =, +, -, @, or tab/CR is prefixed with a single quote (').
 */
export function sanitizeForSheet(value: any): string {
  if (value === null || value === undefined) return '';
  const str = String(value).trim();
  if (/^[=+\-@\t\r]/.test(str)) {
    return `'${str}`;
  }
  return str;
}

interface CacheRecord<T> {
  data: T;
  timestamp: number;
}
const MEMORY_CACHE = new Map<string, CacheRecord<any>>();

export function getMemoryCached<T>(key: string, ttlMs: number): T | null {
  const entry = MEMORY_CACHE.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > ttlMs) {
    MEMORY_CACHE.delete(key);
    return null;
  }
  return entry.data;
}

export function setMemoryCached<T>(key: string, data: T): void {
  MEMORY_CACHE.set(key, { data, timestamp: Date.now() });
}

export function invalidateMemoryCache(key?: string): void {
  if (key) {
    MEMORY_CACHE.delete(key);
  } else {
    MEMORY_CACHE.clear();
  }
}

export async function addContactToSheet(name: string, email: string, mobile: string, message: string, subject?: string) {
  try {
    const webhookUrl = getGoogleSheetsWebhookUrl();

    const cleanSubject = subject && subject.trim() ? sanitizeForSheet(subject.trim()) : 'General Inquiry';

    const payload = {
      sheetName: 'Sheet1',
      source: 'portfolio-nextjs-contact-form',
      name: sanitizeForSheet(name),
      email: sanitizeForSheet(email),
      number: mobile && mobile.startsWith('+') ? "'" + mobile : sanitizeForSheet(mobile),
      subject: cleanSubject,
      message: sanitizeForSheet(message),
      submittedAt: new Date().toISOString(),
    };

    const webhookStartedAt = Date.now();
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Google Sheets webhook failed: ${response.status}`);
    }

    const responseText = await response.text();
    let result: any;
    try {
      result = JSON.parse(responseText);
    } catch {
      throw new Error('Google Sheets returned an unreadable response.');
    }
    if (!result || result.status !== 'success') {
      throw new Error(result?.message || 'Google Sheets did not confirm the message was saved.');
    }

    console.info(`[contact] Apps Script webhook round trip completed in ${Date.now() - webhookStartedAt}ms`);
    invalidateMemoryCache('sheet-contacts');
    return result;
  } catch (error) {
    console.error('Error adding to Google Sheet:', error);
    throw error;
  }
}

export async function getContactsFromSheet(forceRefresh = false) {
  try {
    if (!forceRefresh) {
      const cached = getMemoryCached<any[]>('sheet-contacts', 45_000);
      if (cached) return cached;
    }

    const webhookUrl = getGoogleSheetsWebhookUrl();

    // Append sheetName query param if required by the webhook GET handler
    const readUrl = new URL(webhookUrl);
    readUrl.searchParams.set('sheetName', 'Sheet1');

    // Cache for 30s so the admin panel loads in milliseconds instead of 10+ seconds
    const response = await fetch(readUrl.toString(), {
      next: { revalidate: 30, tags: ['sheet-contacts'] },
    });

    if (!response.ok) {
      throw new Error(`Google Sheets webhook failed: ${response.status}`);
    }

    const rows = await response.json();
    const meta = await getContactsMeta();
    const deletedSet = new Set(meta.deletedIds);
    const repliedSet = new Set(meta.repliedIds);

    // Convert array of objects to array with both index and property access
    if (Array.isArray(rows)) {
      const result: any[] = [];

      rows.forEach((row: any, index: number) => {
        const submittedAt = row.submittedAt || row.createdAt || '';
        const name = row.name || row.firstName || '';
        const email = row.email || '';
        const mobile = row.number || row.mobile || '';
        const subject = row.subject || '';
        const message = row.message || '';

        // Filter out empty rows (e.g. artifact logs from webhooks or blank submissions)
        if (!name && !email && !mobile && !message && !subject) {
          return;
        }

        const id = getContactId(row, index);
        if (deletedSet.has(id)) {
          return; // Skip deleted row
        }

        let status: 'pending' | 'replied' = 'pending';
        if (repliedSet.has(id) || row.status === 'replied' || row.replied === true || row.replied === 'true') {
          status = 'replied';
        }

        const contactItem: any = [submittedAt, name, email, mobile, message, status, id];
        contactItem.id = id;
        contactItem.submittedAt = submittedAt;
        contactItem.name = name;
        contactItem.email = email;
        contactItem.mobile = mobile;
        contactItem.subject = subject;
        contactItem.message = message;
        contactItem.status = status;

        result.push(contactItem);
      });

      setMemoryCached('sheet-contacts', result);
      return result;
    }

    return [];
  } catch (error) {
    console.error('Error fetching from Google Sheet:', error);
    const cached = getMemoryCached<any[]>('sheet-contacts', 300_000);
    if (cached) return cached;
    throw error;
  }
}

export async function getVisitorsFromSheet(forceRefresh = false) {
  try {
    if (!forceRefresh) {
      const cached = getMemoryCached<any[]>('sheet-visitors', 45_000);
      if (cached) return cached;
    }

    const webhookUrl = getGoogleSheetsWebhookUrl();

    const readUrl = new URL(webhookUrl);
    readUrl.searchParams.set('sheetName', 'Visitors');

    // Cache for 30s so the admin dashboard doesn't stall on cold starts
    const response = await fetch(readUrl.toString(), {
      next: { revalidate: 30, tags: ['sheet-visitors'] },
    });

    if (!response.ok) {
      throw new Error(`Google Sheets webhook failed: ${response.status}`);
    }

    const rows = await response.json();

    if (Array.isArray(rows)) {
      const mapped = rows
        .filter((row: any) => row.ip || row.city || row.country || row.timestamp)
        .map((row: any) => ({
          timestamp: row.timestamp || '',
          ip: row.ip || '',
          city: row.city || '',
          region: row.region || '',
          country: row.country || '',
          browser: row.browser || '',
          os: row.os || '',
          device: row.device || '',
          page: row.page || '',
          referrer: row.referrer || '',
        }));

      setMemoryCached('sheet-visitors', mapped);
      return mapped;
    }

    return [];
  } catch (error) {
    console.error('Error fetching visitors from Google Sheet:', error);
    const cached = getMemoryCached<any[]>('sheet-visitors', 300_000);
    if (cached) return cached;
    return []; // Don't throw — visitors failing shouldn't break the admin panel
  }
}

export interface VisitorData {
  ip: string;
  city: string;
  region: string;
  country: string;
  browser: string;
  os: string;
  device: string;
  page: string;
  referrer: string;
}

export async function addVisitorToSheet(visitor: VisitorData) {
  try {
    const webhookUrl = getGoogleSheetsWebhookUrl();

    const payload = {
      sheetName: 'Visitors',
      source: 'portfolio-visitor-tracking',
      timestamp: new Date().toISOString(),
      ip: sanitizeForSheet(visitor.ip),
      city: sanitizeForSheet(visitor.city),
      region: sanitizeForSheet(visitor.region),
      country: sanitizeForSheet(visitor.country),
      browser: sanitizeForSheet(visitor.browser),
      os: sanitizeForSheet(visitor.os),
      device: sanitizeForSheet(visitor.device),
      page: sanitizeForSheet(visitor.page),
      referrer: sanitizeForSheet(visitor.referrer),
    };

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Google Sheets webhook failed: ${response.status}`);
    }

    return await response.text();
  } catch (error) {
    console.error('Error logging visitor to Google Sheet:', error);
    throw error;
  }
}

export interface BookingRecord {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  businessCategory?: string;
  businessName?: string;
  serviceNeed?: string;
  businessGoal?: string;
  budgetRange?: string;
  targetStart?: string;
  topic?: string;
  notes?: string;
  startIso: string;
  endIso: string;
  meetLink: string;
  calendarLink?: string;
  timeZone: string;
  paymentId?: string;
  paymentStatus?: string;
  paymentAmount?: string | number;
  status?: 'pending' | 'completed' | string;
}

/** Mirrors a confirmed Google Meet booking into the "Bookings" tab of the sheet. */
export async function addBookingToSheet(booking: BookingRecord) {
  try {
    const webhookUrl = getGoogleSheetsWebhookUrl();

    const readable = new Intl.DateTimeFormat('en-GB', {
      timeZone: booking.timeZone,
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(booking.startIso));

    const bookingId = booking.id || `bk_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;

    const payload = {
      action: 'addBooking',
      sheetName: 'Bookings',
      source: 'portfolio-booking-google-meet',
      id: bookingId,
      bookedAt: new Date().toISOString(),
      name: sanitizeForSheet(booking.name),
      email: sanitizeForSheet(booking.email),
      phone: sanitizeForSheet(booking.phone || ''),
      businessCategory: sanitizeForSheet(booking.businessCategory || ''),
      businessName: sanitizeForSheet(booking.businessName || ''),
      serviceNeed: sanitizeForSheet(booking.serviceNeed || booking.topic || ''),
      businessGoal: sanitizeForSheet(booking.businessGoal || ''),
      budgetRange: sanitizeForSheet(booking.budgetRange || ''),
      targetStart: sanitizeForSheet(booking.targetStart || ''),
      topic: sanitizeForSheet(booking.topic || ''),
      notes: sanitizeForSheet(booking.notes || ''),
      start: booking.startIso,
      end: booking.endIso,
      localTime: `${readable} (${booking.timeZone})`,
      timeZone: booking.timeZone,
      meetLink: booking.meetLink,
      calendarLink: booking.calendarLink || '',
      paymentId: sanitizeForSheet(booking.paymentId || ''),
      paymentStatus: sanitizeForSheet(booking.paymentStatus || ''),
      paymentAmount: booking.paymentAmount ? String(booking.paymentAmount) : '',
      status: booking.status || 'pending',
    };

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Google Sheets webhook failed: ${response.status}`);
    }

    const responseText = await response.text();
    let result: any;
    try {
      result = JSON.parse(responseText);
    } catch {
      // non-JSON response is permitted
    }
    if (result && result.status !== 'success') {
      throw new Error(result.message || 'Google Sheets did not confirm the booking was saved.');
    }

    invalidateMemoryCache('sheet-bookings');
    return result || responseText;
  } catch (error) {
    console.error('Error logging booking to Google Sheet:', error);
    throw error;
  }
}

export async function getBookingsFromSheet(forceRefresh = false) {
  try {
    if (!forceRefresh) {
      const cached = getMemoryCached<any[]>('sheet-bookings', 30_000);
      if (cached) return cached;
    }

    const webhookUrl = getGoogleSheetsWebhookUrl();

    const readUrl = new URL(webhookUrl);
    readUrl.searchParams.set('sheetName', 'Bookings');

    const response = await fetch(readUrl.toString(), {
      next: { revalidate: 15, tags: ['sheet-bookings'] },
    });
    if (!response.ok) {
      throw new Error(`Google Sheets webhook failed: ${response.status}`);
    }

    const rows = await response.json();
    const meta = await getBookingsMeta();
    const deletedSet = new Set(meta.deletedIds);

    if (Array.isArray(rows)) {
      const result: any[] = [];

      rows.forEach((row: any, index: number) => {
        const id = getBookingId(row, index);

        // Filter out locally deleted meetings so they disappear immediately
        if (deletedSet.has(id)) {
          return;
        }

        const name = String(row.name || '').trim();
        const email = String(row.email || '').trim().toLowerCase();
        const start = String(row.start || '').trim();
        const bookedAt = String(row.bookedAt || '').trim();

        // Skip completely blank rows
        if (!name && !email && !start && !bookedAt) {
          return;
        }

        let status: 'pending' | 'completed' = 'pending';
        if (meta.statusOverrides[id]) {
          status = meta.statusOverrides[id];
        } else if (
          String(row.status || '').trim().toLowerCase() === 'completed' ||
          String(row.status || '').trim().toLowerCase() === 'done'
        ) {
          status = 'completed';
        }

        result.push({
          id,
          bookedAt,
          name,
          email,
          phone: row.phone || row.mobile || '',
          businessCategory: row.businessCategory || '',
          businessName: row.businessName || '',
          serviceNeed: row.serviceNeed || row.topic || '',
          businessGoal: row.businessGoal || '',
          budgetRange: row.budgetRange || '',
          targetStart: row.targetStart || '',
          topic: row.topic || '',
          notes: row.notes || '',
          start,
          end: row.end || '',
          localTime: row.localTime || row.start || '',
          timeZone: row.timeZone || '',
          meetLink: row.meetLink || '',
          calendarLink: row.calendarLink || '',
          paymentId: row.paymentId || '',
          paymentStatus: row.paymentStatus || '',
          paymentAmount: row.paymentAmount || '',
          status,
        });
      });

      setMemoryCached('sheet-bookings', result);
      return result;
    }
    return [];
  } catch (error) {
    console.error('Error fetching bookings from Google Sheet:', error);
    const cached = getMemoryCached<any[]>('sheet-bookings', 300_000);
    if (cached) return cached;
    return [];
  }
}

export async function updateBookingStatusInSheet(
  id: string,
  status: 'pending' | 'completed',
  identifier?: { start?: string; email?: string; bookedAt?: string }
) {
  try {
    invalidateMemoryCache('sheet-bookings');
    return await markBookingStatusServer(id, status, identifier);
  } catch (error) {
    console.error('Error updating booking status:', error);
    throw error;
  }
}

export async function deleteBookingFromSheet(
  id: string,
  identifier?: { start?: string; email?: string; bookedAt?: string }
) {
  try {
    invalidateMemoryCache('sheet-bookings');
    return await deleteBookingsServer([id], identifier);
  } catch (error) {
    console.error('Error deleting booking:', error);
    throw error;
  }
}

export async function deleteMultipleBookingsFromSheet(ids: string[]) {
  try {
    invalidateMemoryCache('sheet-bookings');
    return await deleteBookingsServer(ids);
  } catch (error) {
    console.error('Error deleting multiple bookings:', error);
    throw error;
  }
}

/* ──────── Coupons Google Sheet Sync ──────── */

export interface SheetCoupon {
  id: string;
  code: string;
  type: 'percent' | 'flat';
  value: number;
  description?: string;
  isActive: boolean;
  expiresAt?: string | null;
  maxUses?: number | null;
  usedCount: number;
  createdAt: string;
  updatedAt?: string;
}

export async function getCouponsFromSheet(forceRefresh = false): Promise<SheetCoupon[]> {
  try {
    if (!forceRefresh) {
      const cached = getMemoryCached<SheetCoupon[]>('sheet-coupons', 45_000);
      if (cached) return cached;
    }

    const webhookUrl = getGoogleSheetsWebhookUrl();
    const readUrl = new URL(webhookUrl);
    readUrl.searchParams.set('sheetName', 'Coupons');

    const response = await fetch(readUrl.toString(), {
      next: { revalidate: 15, tags: ['sheet-coupons'] },
    });

    if (!response.ok) {
      return [];
    }

    const rows = await response.json();
    if (Array.isArray(rows)) {
      const mapped = rows
        .filter((row: any) => row.code)
        .map((row: any) => ({
          id: String(row.id || '').trim(),
          code: String(row.code || '').trim().toUpperCase(),
          type: (row.type === 'flat' ? 'flat' : 'percent') as 'flat' | 'percent',
          value: Number(row.value) || 0,
          description: String(row.description || ''),
          isActive: String(row.isActive).toLowerCase() !== 'false',
          expiresAt: row.expiresAt ? String(row.expiresAt) : null,
          maxUses: row.maxUses ? Number(row.maxUses) : null,
          usedCount: Number(row.usedCount) || 0,
          createdAt: row.createdAt || new Date().toISOString(),
          updatedAt: row.updatedAt || undefined,
        }));
      setMemoryCached('sheet-coupons', mapped);
      return mapped;
    }
    return [];
  } catch (error) {
    console.error('Error fetching coupons from Google Sheet:', error);
    const cached = getMemoryCached<SheetCoupon[]>('sheet-coupons', 300_000);
    if (cached) return cached;
    return [];
  }
}

export async function syncCouponToSheet(coupon: SheetCoupon) {
  try {
    const webhookUrl = getGoogleSheetsWebhookUrl();
    const payload = {
      action: 'saveCoupon',
      sheetName: 'Coupons',
      coupon: {
        id: coupon.id,
        code: coupon.code.toUpperCase(),
        type: coupon.type,
        value: coupon.value,
        description: coupon.description || '',
        isActive: coupon.isActive,
        expiresAt: coupon.expiresAt || '',
        maxUses: coupon.maxUses !== null && coupon.maxUses !== undefined ? coupon.maxUses : '',
        usedCount: coupon.usedCount || 0,
        createdAt: coupon.createdAt,
        updatedAt: coupon.updatedAt || new Date().toISOString(),
      },
    };

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Google Sheets webhook failed: ${response.status}`);
    }

    const res = await response.json();
    invalidateMemoryCache('sheet-coupons');
    return res;
  } catch (error) {
    console.error('Error syncing coupon to Google Sheet:', error);
    return null;
  }
}

export async function deleteCouponFromSheet(id: string, code?: string) {
  try {
    const webhookUrl = getGoogleSheetsWebhookUrl();
    const payload = {
      action: 'deleteCoupon',
      sheetName: 'Coupons',
      id,
      code: code ? code.toUpperCase() : undefined,
    };

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Google Sheets webhook failed: ${response.status}`);
    }

    invalidateMemoryCache('sheet-coupons');
    return await response.json();
  } catch (error) {
    console.error('Error deleting coupon from Google Sheet:', error);
    return null;
  }
}

export async function incrementCouponUsageInSheet(code: string) {
  try {
    const webhookUrl = getGoogleSheetsWebhookUrl();
    const payload = {
      action: 'incrementCouponUsage',
      sheetName: 'Coupons',
      code: code.toUpperCase(),
    };

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Google Sheets webhook failed: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error incrementing coupon usage in Google Sheet:', error);
    return null;
  }
}

export async function bulkSyncCouponsToSheet(coupons: SheetCoupon[]) {
  try {
    const webhookUrl = getGoogleSheetsWebhookUrl();
    const payload = {
      action: 'bulkSyncCoupons',
      sheetName: 'Coupons',
      coupons: coupons.map((c) => ({
        id: c.id,
        code: c.code.toUpperCase(),
        type: c.type,
        value: c.value,
        description: c.description || '',
        isActive: c.isActive,
        expiresAt: c.expiresAt || '',
        maxUses: c.maxUses !== null && c.maxUses !== undefined ? c.maxUses : '',
        usedCount: c.usedCount || 0,
        createdAt: c.createdAt,
        updatedAt: c.updatedAt || new Date().toISOString(),
      })),
    };

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Google Sheets webhook failed: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error bulk syncing coupons to Google Sheet:', error);
    return null;
  }
}

